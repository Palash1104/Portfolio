import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame, extend } from "@react-three/fiber";
import { Points } from "@react-three/drei";
import * as THREE from "three";
import * as random from "maath/random/dist/maath-random.esm";

extend({ PointsMaterial: THREE.PointsMaterial });

const Starfield = (props) => {
  const ref = useRef();

  const sphere = random.inSphere(new Float32Array(10000), { radius: 1.1 });

  const [starSize, setStarSize] = useState(
    window.innerWidth < 600 ? 0.0015 : 0.002
  );

  useEffect(() => {
    const handleResize = () => {
      setStarSize(window.innerWidth < 600 ? 0.0015 : 0.002);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useFrame((state, delta) => {
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 10;
    ref.current.rotation.z -= delta / 10;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} {...props}>
        <pointsMaterial
          attach="material"
          size={starSize}
          color="white"
          sizeAttenuation={true}
          depthWrite={false}
          transparent
        />
      </Points>
    </group>
  );
};

const Stars = (props) => {
  return (
    <div className={props.className}>
      <Canvas camera={{ position: [0, 0, 1] }}>
        <Starfield />
      </Canvas>
    </div>
  );
};

export default Stars;
