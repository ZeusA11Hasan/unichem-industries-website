import { Suspense, useEffect, useRef } from "react";
import type React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

interface BagModelProps {
  scrollGroupRef: React.RefObject<THREE.Group | null>;
  landedRef: React.RefObject<boolean>;
}

function CementBagModel({ scrollGroupRef, landedRef }: BagModelProps) {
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

  // Hero idle float – frozen once the bag has landed on the podium
  useFrame((state) => {
    if (!hoverGroupRef.current) return;
    if (landedRef.current) return; // stop floating after landing
    const t = state.clock.elapsedTime;
    hoverGroupRef.current.position.y = -0.18 + Math.sin(t * 1.8) * 0.05;
    hoverGroupRef.current.rotation.y = 0.55 + Math.sin(t * 0.28) * 0.03;
    hoverGroupRef.current.rotation.z = 0.03 + Math.sin(t * 0.22) * 0.012;
  });

  // Set the initial 3D position of the scroll‑group (outer wrapper)
  useEffect(() => {
    const group = scrollGroupRef?.current;
    if (!group) return;

    const setHeroStart = () => {
      const isMobile = window.innerWidth < 768;
      const isTablet = window.innerWidth < 1024;
      if (isMobile) {
        group.position.set(0, -0.18, 0);
        group.rotation.set(-0.04, 0.12, 0);
        group.scale.set(0.82, 0.82, 0.82);
      } else if (isTablet) {
        group.position.set(0, -0.1, 0);
        group.rotation.set(-0.06, 0.16, 0);
        group.scale.set(0.92, 0.92, 0.92);
      } else {
        group.position.set(0, -0.04, 0);
        group.rotation.set(-0.08, 0.22, 0);
        group.scale.set(1.05, 1.05, 1.05);
      }
    };

    setHeroStart();
    window.addEventListener("resize", setHeroStart);
    return () => window.removeEventListener("resize", setHeroStart);
  }, [scrollGroupRef]);

  return (
    <group ref={scrollGroupRef}>
      {/* Inner group handles the idle hover float and initial facing direction */}
      <group
        ref={hoverGroupRef}
        position={[0, -0.02, -0.1]}
        rotation={[-Math.PI / 2.06, 0.48, 0.32]}
        scale={3.45}
      >
        <primitive object={scene} />
      </group>
    </group>
  );
}

useGLTF.preload("/cement_bag.glb");

interface CementBag3DProps {
  scrollGroupRef: React.RefObject<THREE.Group | null>;
  landedRef: React.RefObject<boolean>;
}

export default function CementBag3D({ scrollGroupRef, landedRef }: CementBag3DProps) {
  return (
    // Fixed full‑viewport overlay so the bag can travel between sections
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 50,
        pointerEvents: "none",
      }}
    >
      <Canvas
        shadows
        camera={{ position: [0, 1.05, 7.2], fov: 31 }}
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

          <CementBagModel scrollGroupRef={scrollGroupRef} landedRef={landedRef} />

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
