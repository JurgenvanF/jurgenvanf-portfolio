import { Suspense, useEffect } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { useGLTF, Preload } from "@react-three/drei";
import HeadModel from "./HeadModel";

const MODEL_URL = `${import.meta.env.BASE_URL}HeadModel.glb`;

// Start downloading the model as soon as this chunk is loaded
useGLTF.preload(MODEL_URL);

// Tells the parent when the scene is truly ready to be shown. It renders two
// frames first, so shader compilation and texture uploads (the expensive part
// of a first render) happen while the scene is still invisible instead of
// stalling the fade-in.
function ReadyNotifier({ onReady }) {
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    let second;
    invalidate();
    const first = requestAnimationFrame(() => {
      invalidate();
      second = requestAnimationFrame(() => onReady?.());
    });

    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
    };
  }, [invalidate, onReady]);

  return null;
}

// "visible": the 3D view is shown; "active": render continuously. While the
// scene is only warming up it renders on demand, so it costs nothing.
export default function HeadScene({ visible, active, onReady }) {
  return (
    <Canvas
      className={`head-viewer__scene ${visible ? "head-viewer__scene--visible" : ""}`}
      camera={{ position: [0, 0, 3.6] }}
      dpr={[1, 2]}
      // Fill the container (R3F otherwise applies its own inline sizing)
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      frameloop={active ? "always" : "demand"}
    >
      <ambientLight intensity={2} />
      <pointLight position={[100, 100, 100]} />
      <Suspense fallback={null}>
        <HeadModel url={MODEL_URL} />
        <Preload all />
        <ReadyNotifier onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}
