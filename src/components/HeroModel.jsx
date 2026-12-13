import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

// A small, light 3D shape: no model files to download, slow rotation only.
const Shape = () => {
  const group = useRef();

  useFrame((_, delta) => {
    group.current.rotation.y += delta * 0.22;
    group.current.rotation.x += delta * 0.08;
  });

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[1.45, 1]} />
        <meshStandardMaterial color='#2563EB' flatShading roughness={0.35} metalness={0.15} />
      </mesh>
      <mesh scale={1.28}>
        <icosahedronGeometry args={[1.45, 1]} />
        <meshBasicMaterial color='#60A5FA' wireframe transparent opacity={0.35} />
      </mesh>
    </group>
  );
};

const HeroModel = () => (
  <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5.2], fov: 45 }} gl={{ antialias: true, alpha: true }}>
    <ambientLight intensity={0.7} />
    <directionalLight position={[3, 4, 5]} intensity={1.1} />
    <directionalLight position={[-4, -2, -3]} intensity={0.35} color='#93C5FD' />
    <Shape />
  </Canvas>
);

export default HeroModel;
