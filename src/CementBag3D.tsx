import { Suspense, useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

function CementBagModel() {
  const { scene } = useGLTF("/cement_bag.glb");
  const meshRef = useRef<THREE.Group>(null);

  useEffect(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const center = box.getCenter(new THREE.Vector3());

    scene.position.x -= center.x;
    scene.position.z -= center.z;

    const newBox = new THREE.Box3().setFromObject(scene);
    scene.position.y -= newBox.min.y;
  }, [scene]);

  useFrame((state) => {
    if (!meshRef.current) return;

    const t = state.clock.elapsedTime;

    // Smooth hover
    meshRef.current.position.y =
      -0.550 + Math.sin(t * 2.35) * 0.06;

    // Slight right-facing sway
    meshRef.current.rotation.y =
      0.1 + Math.sin(t * 0.3) * 0.015;
  });

  return (
    <group
      ref={meshRef}
      position={[0, -0.15, -0.25]}
      rotation={[-Math.PI / 2.2, 0.5, 0.7]}
      scale={4}
    >
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload("/cement_bag.glb");

export default function CementBag3D() {
  return (
    <div className="w-full h-full overflow-visible">
      <Canvas
        shadows
        camera={{
          position: [0, 1, 7],
          fov: 32,
        }}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
        }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.8} />

          <directionalLight
            position={[6, 8, 6]}
            intensity={1.6}
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
          />

          <directionalLight
            position={[-4, 4, -2]}
            intensity={0.6}
          />

          <Environment preset="studio" />

          <CementBagModel />

          {/* Fixed shadow */}
          <ContactShadows
            position={[0, -1.85, 0]}
            opacity={0.25}
            scale={3}
            blur={4}
            far={5}
            resolution={1024}
            color="#000000"
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
