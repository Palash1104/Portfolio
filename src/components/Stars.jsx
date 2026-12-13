import { useRef, useState, useEffect, useMemo } from "react";
import { Canvas, useFrame, extend } from "@react-three/fiber";
import { Points } from "@react-three/drei";
import * as THREE from "three";
import * as random from "maath/random/dist/maath-random.esm";

extend({ PointsMaterial: THREE.PointsMaterial });

// The dots globe behind the whole page: a sphere of points with the camera
// inside it, turning slowly and drifting a few degrees toward the cursor.
const Starfield = (props) => {
  const ref = useRef();
  const parallax = useRef();
  const pointer = useRef({ x: 0, y: 0 });

  // Generated once, so the stars don't jump when the window is resized.
  const sphere = useMemo(
    () => random.inSphere(new Float32Array(10000), { radius: 1.1 }),
    []
  );

  // Track the cursor (as -1..1 across the window) for the parallax drift.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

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

    // Ease the whole field a few degrees toward the cursor.
    const group = parallax.current;
    const ease = Math.min(1, delta * 2);
    group.rotation.y += (pointer.current.x * 0.08 - group.rotation.y) * ease;
    group.rotation.x += (pointer.current.y * 0.08 - group.rotation.x) * ease;
  });

  return (
    <group ref={parallax}>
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
    </group>
  );
};

const Stars = (props) => {
  return (
    <div className={props.className} aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <Starfield />
      </Canvas>
    </div>
  );
};

export default Stars;
