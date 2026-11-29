import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import HeadModel from "./HeadModel";

export default function HeadScene({ visible }) {
  return (
    <Canvas
      className={`model ${visible ? "visible" : ""}`}
      camera={{ position: [0, 0, 3] }}
      dpr={[1, 2]}
      // Stop rendering while the 2D picture is shown
      frameloop={visible ? "always" : "never"}
    >
      <ambientLight intensity={2} />
      <pointLight position={[100, 100, 100]} />
      <Suspense fallback={null}>
        <HeadModel url="/HeadModel.glb" />
      </Suspense>
    </Canvas>
  );
}
