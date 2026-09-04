'use client'
import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";

import CanvasLoader from "../Loader";

const Office = () => {
  // TODO: update this path to wherever your .glb file actually lives
  // inside /public, e.g. "/office/office.glb"
  const office = useGLTF("/computer-optimized-transformed.glb");

  return (
    <mesh>
      {/* Soft overall fill so the model isn't crushed to black */}
      <ambientLight intensity={0.45} color='#ffffff' />
      <hemisphereLight intensity={0.4} groundColor='black' color='#ffffff' />

      {/* Key light - defines the form, casts the main shadow */}
      <spotLight
        position={[-20, 50, 10]}
        angle={0.15}
        penumbra={1}
        intensity={1.3}
        castShadow
        shadow-mapSize={1024}
        color='#ffffff'
      />

      {/* Fill light so the near side isn't a silhouette */}
      <pointLight position={[10, 5, 10]} intensity={0.6} color='#ffffff' />

      {/* Red accent rim light - ties the model to the site's red/black palette */}
      <pointLight position={[-12, 3, -8]} intensity={2.2} color='#b4121a' />

      <primitive
        object={office.scene}
        scale={0.02}
        position={[0, -1, 0]}
        rotation={[0, 0, 0]}
      />
    </mesh>
  );
};

const OfficeCanvas = () => {
  return (
    <Canvas
      frameloop='demand'
      shadows
      dpr={[1, 2]}
      camera={{ position: [10, 3, 5], fov: 25 }}
      gl={{ preserveDrawingBuffer: true }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          autoRotate
          autoRotateSpeed={1.2}
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <Office />
      </Suspense>

      <Preload all />
    </Canvas>
  );
};

export default OfficeCanvas;