import { Suspense, useCallback, useEffect, useRef } from "react";
import type React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

interface BagModelProps {
  scrollGroupRef: React.RefObject<THREE.Group | null>;
  onGroupReady?: (group: THREE.Group | null) => void;
}

function CementBagModel({ scrollGroupRef, onGroupReady }: BagModelProps) {
  const { scene } = useGLTF("/cement_bag.glb");
  const hoverGroupRef = useRef<THREE.Group>(null);

  // Centre the raw GLTF geometry once on mount
  useEffect(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const center = box.getCenter(new THREE.Vector3());
    scene.position.x -= center.x;
    scene.position.z -= center.z;
    const newBox = new THREE.Box3().setFromObject(scene);
    scene.position.y -= newBox.min.y;
  }, [scene]);

  // Hero idle float – always active because the bag now stays in the fixed canvas.
  useFrame((state) => {
    if (!hoverGroupRef.current) return;
    const t = state.clock.elapsedTime;
    hoverGroupRef.current.position.y = -0.14 + Math.sin(t * 1.5) * 0.055;
    hoverGroupRef.current.rotation.y = 0.18 + Math.sin(t * 0.32) * 0.035;
    hoverGroupRef.current.rotation.z = 0.02 + Math.sin(t * 0.28) * 0.014;
  });

  const handleOuterGroupRef = useCallback(
    (node: THREE.Group | null) => {
      scrollGroupRef.current = node;
      onGroupReady?.(node);
    },
    [onGroupReady, scrollGroupRef],
  );

  useEffect(() => {
    return () => {
      onGroupReady?.(null);
    };
  }, [onGroupReady]);

  return (
    <group ref={handleOuterGroupRef} position={[0, 0, 0]} rotation={[0, 0, 0]} scale={1}>
      {/* Inner group handles the idle hover float and initial facing direction */}
      <group
        ref={hoverGroupRef}
        position={[0, -0.04, -0.08]}
        rotation={[-Math.PI / 2.08, 0.26, 0.18]}
        scale={3.3}
      >
        <primitive object={scene} />
      </group>
    </group>
  );
}

useGLTF.preload("/cement_bag.glb");

interface CementBag3DProps {
  scrollGroupRef: React.RefObject<THREE.Group | null>;
  onGroupReady?: (group: THREE.Group | null) => void;
}

export default function CementBag3D({ scrollGroupRef, onGroupReady }: CementBag3DProps) {
  return (
    // Fixed full‑viewport overlay so the bag can travel between sections
    <div
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 40,
        pointerEvents: "none",
      }}
    >
      <Canvas
        shadows
        camera={{ position: [0, 1.15, 7.25], fov: 30 }}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
        }}
        dpr={[1, 2]}
        style={{ pointerEvents: "none" }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={1.05} />

          <directionalLight
            position={[6, 9, 7]}
            intensity={1.9}
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
          />

          <directionalLight position={[-4, 4, -2]} intensity={0.75} />

          <pointLight position={[0, 1.5, 4]} intensity={0.55} color="#6ea0ff" />

          <Environment preset="studio" />

          <CementBagModel scrollGroupRef={scrollGroupRef} onGroupReady={onGroupReady} />

          {/* Ambient glow disc under the bag */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.92, 0]}>
            <circleGeometry args={[2.55, 64]} />
            <meshBasicMaterial color="#6ea0ff" transparent opacity={0.17} />
          </mesh>

          <ContactShadows
            position={[0, -1.72, 0]}
            opacity={0.32}
            scale={2.9}
            blur={5.2}
            far={4.4}
            resolution={1024}
            color="#000000"
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
