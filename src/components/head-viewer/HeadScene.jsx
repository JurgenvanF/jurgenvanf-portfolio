import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import HeadModel from "./HeadModel";

const MODEL_URL = `${import.meta.env.BASE_URL}HeadModel.glb`;

// Start downloading the model as soon as this chunk is loaded
useGLTF.preload(MODEL_URL);

// "visible": the 3D view is shown; "active": the scene should render at all
export default function HeadScene({ visible, active, onReady }) {
  return (
    <Canvas
      className={`head-viewer__scene ${visible ? "head-viewer__scene--visible" : ""}`}
      camera={{ position: [0, 0, 3] }}
      dpr={[1, 2]}
      // Fill the container (R3F otherwise applies its own inline sizing)
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      // Do not render while the 2D picture is shown
      frameloop={active ? "always" : "never"}
    >
      <ambientLight intensity={2} />
      <pointLight position={[100, 100, 100]} />
      <Suspense fallback={null}>
        <HeadModel url={MODEL_URL} onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}
