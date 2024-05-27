import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Decal,
  Float,
  OrbitControls,
  Preload,
  useTexture,
} from "@react-three/drei";

const BallCanvas = (props) => {
  const [decal] = useTexture([props.imgUrl]);

  return (
    <Float speed={2.75} rotationIntensity={1} floatIntensity={4}>
      <mesh castShadow receiveShadow scale={2.75}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#CAC8C8"
          polygonOffset
          polygonOffsetFactor={5}
          flatShading
        />
        <Decal
          position={[0, 0, 1]}
          map={decal}
          rotation={[2 * Math.PI, 0, 6.25]}
          flatShading
        />
      </mesh>
      <ambientLight intensity={0.5} />
      <directionalLight position={[0, 0, 0.5]} />
    </Float>
  );
};

const Ball = ({ icon }) => {
  return (
    <Canvas frameloop="always" gl={{ preserveDrawingBuffer: true }}>
      <Suspense fallback={null}>
        <OrbitControls enableZoom={false} />
        <BallCanvas imgUrl={icon} />
      </Suspense>

      <Preload all />
    </Canvas>
  );
};

export default Ball;
