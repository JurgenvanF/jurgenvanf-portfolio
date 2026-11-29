import { useRef, useEffect } from "react";
import { useGLTF, useAnimations } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { LoopOnce, MathUtils } from "three";

// -----------------------
// SETTINGS
// -----------------------
const FOLLOW_RADIUS = 2.0; // eyes always follow within this radius
const HEAD_START_DISTANCE = 0.1; // head moves only if farther than this
const HEAD_RADIUS_Y_OFFSET = 0.2; // vertical offset for head follow radius
const VERTICAL_OFFSET = -0.2; // eyes look slightly down at center
const CROSS_EYE_AMOUNT = 0.08; // subtle cross-eyed neutral

// Smoothing speeds. They are defined as the per-frame blend factor at 60 fps
// and converted to a rate, so the motion feels the same on every refresh rate.
const toRate = (perFrameFactor) => -Math.log(1 - perFrameFactor) * 60;
const EYE_RATE = toRate(0.1);
const HEAD_RATE = toRate(0.05);
const MOUSE_RETURN_RATE = toRate(0.05); // how fast the target moves back when leaving

const BLINK_MIN_DELAY = 3000;
const BLINK_EXTRA_DELAY = 7000;
const IDLE_MIN_DELAY = 2000;
const IDLE_EXTRA_DELAY = 3000;

// Frame-rate independent exponential smoothing
const damp = (current, target, rate, dt) =>
  MathUtils.lerp(current, target, 1 - Math.exp(-rate * dt));

export default function HeadModel({ url, onReady }) {
  const modelRef = useRef();
  const { scene, animations } = useGLTF(url);
  const gl = useThree((state) => state.gl);
  const { actions } = useAnimations(animations, modelRef);

  const neckRef = useRef(null);
  const eyeLRef = useRef(null);
  const eyeRRef = useRef(null);

  // Pointer state lives in refs: it changes constantly and must not re-render
  const pointer = useRef({ x: 0, y: 0, inside: false });
  const smoothPointer = useRef({ x: 0, y: 0 });
  const eyeTarget = useRef({ x: 1.5, z: 0 });
  const eyeFollowStrength = useRef(0);
  const headFollowStrength = useRef(0);

  // Tell the parent the model is in the scene
  useEffect(() => {
    onReady?.();
  }, [onReady]);

  // Find the bones we animate by hand
  useEffect(() => {
    const root = modelRef.current;
    if (!root) return;
    neckRef.current = root.getObjectByName("Neck_03") ?? null;
    eyeLRef.current = root.getObjectByName("Eye_l") ?? null;
    eyeRRef.current = root.getObjectByName("Eye_r") ?? null;
  }, [scene]);

  // Blinking at random intervals
  useEffect(() => {
    const blink = actions.Blink;
    if (!blink) return undefined;

    let timeout;
    const scheduleBlink = () => {
      blink.setLoop(LoopOnce, 1);
      blink.clampWhenFinished = true;
      blink.reset().fadeIn(0.2).play();
      timeout = setTimeout(
        scheduleBlink,
        BLINK_MIN_DELAY + Math.random() * BLINK_EXTRA_DELAY,
      );
    };
    scheduleBlink();

    return () => clearTimeout(timeout);
  }, [actions]);

  // Idle: look around at random
  useEffect(() => {
    let timeout;
    const pickTarget = () => {
      eyeTarget.current = {
        x: 1.3 + Math.random() * 0.4,
        z: -0.4 + Math.random() * 0.8,
      };
      timeout = setTimeout(
        pickTarget,
        IDLE_MIN_DELAY + Math.random() * IDLE_EXTRA_DELAY,
      );
    };
    pickTarget();
    return () => clearTimeout(timeout);
  }, []);

  // Pointer tracking (mouse, touch and pen). Touch never calls preventDefault,
  // so the page stays scrollable when a finger rests on the canvas.
  useEffect(() => {
    const canvas = gl.domElement;

    const update = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointer.current.inside = true;
    };
    const leave = () => {
      pointer.current.inside = false;
    };

    canvas.addEventListener("pointermove", update);
    canvas.addEventListener("pointerdown", update);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("pointerup", leave);
    canvas.addEventListener("pointercancel", leave);

    return () => {
      canvas.removeEventListener("pointermove", update);
      canvas.removeEventListener("pointerdown", update);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("pointerup", leave);
      canvas.removeEventListener("pointercancel", leave);
    };
  }, [gl]);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const { inside } = pointer.current;

    // Smooth pointer position (returns to center when the pointer leaves)
    smoothPointer.current.x = damp(
      smoothPointer.current.x,
      inside ? pointer.current.x : 0,
      MOUSE_RETURN_RATE,
      delta,
    );
    smoothPointer.current.y = damp(
      smoothPointer.current.y,
      inside ? pointer.current.y : 0,
      MOUSE_RETURN_RATE,
      delta,
    );
    const mouseX = smoothPointer.current.x;
    const mouseY = smoothPointer.current.y;

    // Eyes follow within the radius
    const eyesHovering = inside && Math.hypot(mouseX, mouseY) < FOLLOW_RADIUS;
    eyeFollowStrength.current = damp(
      eyeFollowStrength.current,
      eyesHovering ? 1 : 0,
      EYE_RATE,
      delta,
    );

    // The head follows once the pointer is far enough from its (offset) center
    const distHead = Math.hypot(mouseX, mouseY - HEAD_RADIUS_Y_OFFSET);
    const headHovering =
      inside && distHead > HEAD_START_DISTANCE && distHead < FOLLOW_RADIUS;
    headFollowStrength.current = damp(
      headFollowStrength.current,
      headHovering ? 1 : 0,
      HEAD_RATE,
      delta,
    );

    // Neck rotation
    const neck = neckRef.current;
    if (neck) {
      neck.rotation.y = MathUtils.lerp(
        0,
        mouseX * 0.5,
        headFollowStrength.current,
      );
      neck.rotation.x = MathUtils.lerp(
        0,
        -mouseY * 0.3,
        headFollowStrength.current,
      );
      neck.rotation.z = Math.sin(t * 0.5) * 0.05;
    }

    // Eye rotation
    const eyeL = eyeLRef.current;
    const eyeR = eyeRRef.current;
    if (!eyeL || !eyeR) return;

    const v = MathUtils.clamp((mouseY + 1) / 2 + VERTICAL_OFFSET, 0, 1);
    const followEyeX = MathUtils.lerp(1.7, 1.3, v);
    const baseEyeZ = MathUtils.lerp(0.4, -0.4, (mouseX + 1) / 2);

    const strength = eyeFollowStrength.current;
    const { x: idleX, z: idleZ } = eyeTarget.current;
    const finalX = MathUtils.lerp(idleX, followEyeX, strength);
    const finalLeftZ = MathUtils.lerp(
      idleZ,
      baseEyeZ - CROSS_EYE_AMOUNT,
      strength,
    );
    const finalRightZ = MathUtils.lerp(
      idleZ,
      baseEyeZ + CROSS_EYE_AMOUNT,
      strength,
    );

    eyeL.rotation.x = damp(eyeL.rotation.x, finalX, EYE_RATE, delta);
    eyeR.rotation.x = damp(eyeR.rotation.x, finalX, EYE_RATE, delta);
    eyeL.rotation.z = damp(eyeL.rotation.z, finalLeftZ, EYE_RATE, delta);
    eyeR.rotation.z = damp(eyeR.rotation.z, finalRightZ, EYE_RATE, delta);
  });

  return (
    <primitive ref={modelRef} object={scene} scale={8} position={[0, -2, 0]} />
  );
}
