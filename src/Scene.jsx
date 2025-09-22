import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useTexture } from '@react-three/drei';
import { SRGBColorSpace } from 'three';

const Cube = () => (
  <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
    <boxGeometry args={[1, 1, 1]} />
    <meshStandardMaterial color="#4ade80" roughness={0.4} metalness={0.2} />
  </mesh>
);

const TexturedSphere = () => {
  const texture = useTexture('/textures/metal.png');
  texture.colorSpace = SRGBColorSpace;

  return (
    <mesh position={[-2, 0.75, -0.5]} castShadow receiveShadow>
      <sphereGeometry args={[0.75, 64, 32]} />
      <meshStandardMaterial
        map={texture}
        color="#60a5fa"
        emissive="#1d4ed8"
        emissiveIntensity={0.25}
        metalness={0.55}
        roughness={0.22}
      />
    </mesh>
  );
};

const TexturedTorus = () => {
  const texture = useTexture('/textures/fabric.png');
  texture.colorSpace = SRGBColorSpace;

  return (
    <mesh position={[2, 0.6, 0.5]} castShadow>
      <torusKnotGeometry args={[0.45, 0.18, 128, 32]} />
      <meshPhongMaterial
        map={texture}
        color="#facc15"
        emissive="#f59e0b"
        shininess={55}
        specular="#fde68a"
      />
    </mesh>
  );
};

const Ground = () => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
    <planeGeometry args={[30, 30]} />
    <meshStandardMaterial color="#484a4e" roughness={0.9} metalness={0.05} />
  </mesh>
);

const Scene = () => {
  return (
    <Canvas shadows camera={{ position: [4, 3.5, 6], fov: 55 }}>
      <color attach="background" args={['#020617']} />
      <ambientLight intensity={0.55} />
      <directionalLight
        position={[6, 9, 4]}
        intensity={1.5}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={0.5}
        shadow-camera-far={35}
        shadow-bias={-0.0004}
      />
      <Suspense fallback={null}>
        <Ground />
        <Cube />
        <TexturedSphere />
        <TexturedTorus />
      </Suspense>
      <OrbitControls enableDamping maxPolarAngle={Math.PI / 2.05} />
    </Canvas>
  );
};

export default Scene;
