import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import type React from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { useGLTF, Environment } from "@react-three/drei";
import gsap from "gsap";
import * as THREE from "three";
import {
  applyBagMap,
  findBagDiffuseMap,
  loadBagSkinTextures,
} from "./utils/bagSkinTextures";

interface BagModelProps {
  scrollGroupRef: React.RefObject<THREE.Group | null>;
  onGroupReady?: (group: THREE.Group | null) => void;
  skinIndex: number;
  swapDirection: number;
  onSwapBusyChange?: (busy: boolean) => void;
}

function CameraBridge({
  onCameraReady,
}: {
  onCameraReady?: (camera: THREE.Camera | null) => void;
}) {
  const camera = useThree((s) => s.camera);
  useEffect(() => {
    onCameraReady?.(camera);
    return () => onCameraReady?.(null);
  }, [camera, onCameraReady]);
  return null;
}

function CementBagModel({
  scrollGroupRef,
  onGroupReady,
  skinIndex,
  swapDirection,
  onSwapBusyChange,
}: BagModelProps) {
  const { scene } = useGLTF("/cement_bag.glb");
  const slideGroupRef = useRef<THREE.Group>(null);
  const skinTexturesRef = useRef<THREE.Texture[]>([]);
  const skinsReadyRef = useRef(false);
  const activeSkinRef = useRef(0);
  const isFirstSkinRef = useRef(true);
  const swapTlRef = useRef<gsap.core.Timeline | null>(null);
  const swapDirectionRef = useRef(swapDirection);
  swapDirectionRef.current = swapDirection;

  // Centre the raw GLTF geometry once on mount (feet on origin)
  useEffect(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const center = box.getCenter(new THREE.Vector3());
    scene.position.x -= center.x;
    scene.position.z -= center.z;
    const newBox = new THREE.Box3().setFromObject(scene);
    scene.position.y -= newBox.min.y;

    // Matte paper baseline before skins load
    scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.isMesh) return;
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const m of materials) {
        const std = m as THREE.MeshStandardMaterial;
        if (!std) continue;
        std.roughness = 1;
        std.metalness = 0;
        std.envMapIntensity = 0;
        std.needsUpdate = true;
      }
    });
  }, [scene]);

  // Load branded Unichem skins (placeholder hue/ribbon skins removed)
  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      const baseMap = findBagDiffuseMap(scene);
      try {
        const maps = await loadBagSkinTextures(baseMap);
        if (cancelled) {
          maps.forEach((t) => t.dispose());
          return;
        }
        skinTexturesRef.current.forEach((t) => t.dispose());
        skinTexturesRef.current = maps;
        skinsReadyRef.current = true;
        applyBagMap(scene, maps[activeSkinRef.current] ?? maps[0]);
      } catch (err) {
        console.warn("[CementBag3D] Failed to load bag skins", err);
      }
    };

    void run();

    return () => {
      cancelled = true;
      skinTexturesRef.current.forEach((t) => t.dispose());
      skinTexturesRef.current = [];
    };
  }, [scene]);

  // Carousel: curved arc exit → swap skin → curved arc enter (outer pose stays with scroll story)
  useEffect(() => {
    const slide = slideGroupRef.current;
    if (!slide) return;

    const applySkin = (index: number) => {
      const maps = skinTexturesRef.current;
      if (!maps.length) return;
      const map = maps[((index % maps.length) + maps.length) % maps.length];
      applyBagMap(scene, map);
      activeSkinRef.current = index;
    };

    if (isFirstSkinRef.current) {
      isFirstSkinRef.current = false;
      applySkin(skinIndex);
      return;
    }

    if (skinIndex === activeSkinRef.current) return;

    swapTlRef.current?.kill();
    onSwapBusyChange?.(true);

    // Forward (1): leave right, enter from left. Prev (-1): opposite.
    const dir = swapDirectionRef.current >= 0 ? 1 : -1;
    const tmp = new THREE.Vector3();

    // Rise + bank through the middle of each arc, settle at the ends
    const exitCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(2.15 * dir, 1.35, -0.65),
      new THREE.Vector3(4.8 * dir, -0.45, -1.25),
    );
    const enterCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-4.8 * dir, -0.45, -1.25),
      new THREE.Vector3(-2.15 * dir, 1.35, -0.65),
      new THREE.Vector3(0, 0, 0),
    );

    const poseAlong = (
      curve: THREE.QuadraticBezierCurve3,
      t: number,
      yawSign: number,
    ) => {
      curve.getPoint(t, tmp);
      slide.position.copy(tmp);
      // Lean into the turn + slight pitch; peak mid-arc
      const lean = Math.sin(t * Math.PI);
      slide.rotation.set(
        -0.12 * lean,
        yawSign * 0.42 * lean,
        yawSign * -0.18 * lean,
      );
      const s = 1 - 0.12 * lean;
      slide.scale.set(s, s * 1.02, s);
    };

    const progress = { t: 0 };

    const tl = gsap.timeline({
      onComplete: () => {
        slide.position.set(0, 0, 0);
        slide.rotation.set(0, 0, 0);
        slide.scale.set(1, 1, 1);
        onSwapBusyChange?.(false);
      },
    });
    swapTlRef.current = tl;

    tl.to(progress, {
      t: 1,
      duration: 0.55,
      ease: "power2.in",
      onUpdate: () => poseAlong(exitCurve, progress.t, dir),
    })
      .add(() => {
        applySkin(skinIndex);
        progress.t = 0;
        poseAlong(enterCurve, 0, -dir);
      })
      .to(progress, {
        t: 1,
        duration: 0.7,
        ease: "power2.out",
        onUpdate: () => poseAlong(enterCurve, progress.t, -dir),
      });

    return () => {
      tl.kill();
      slide.position.set(0, 0, 0);
      slide.rotation.set(0, 0, 0);
      slide.scale.set(1, 1, 1);
      onSwapBusyChange?.(false);
    };
  }, [skinIndex, scene, onSwapBusyChange]);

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
      swapTlRef.current?.kill();
    };
  }, [onGroupReady]);

  return (
    <group ref={handleOuterGroupRef} position={[0, 0, 0]} rotation={[0, 0, 0]} scale={1}>
      {/* Carousel offset — scroll story drives the outer group only */}
      <group ref={slideGroupRef}>
        {/* Upright — yaw driven by useScrollStory */}
        <group rotation={[0, 0, 0]} position={[0, -0.15, 0]}>
          <group rotation={[-Math.PI / 2, 0, 0]} scale={3.3}>
            <primitive object={scene} />
          </group>
        </group>
      </group>
    </group>
  );
}

/** Whether WebGL should be skipped (a11y / extreme low-end only — mobile keeps 3D). */
function shouldDeferWebGL(): boolean {
  if (typeof window === "undefined") return true;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nav = navigator as Navigator & { deviceMemory?: number };
  // Only skip on very constrained devices (≤2GB) when memory API exists
  const veryLowMemory = typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2;

  return reducedMotion || veryLowMemory;
}

// Preload GLB unless deferred (phones load it for Hero + About story).
if (typeof window !== "undefined" && !shouldDeferWebGL()) {
  useGLTF.preload("/cement_bag.glb");
}

interface CementBag3DProps {
  scrollGroupRef: React.RefObject<THREE.Group | null>;
  onGroupReady?: (group: THREE.Group | null) => void;
  onCameraReady?: (camera: THREE.Camera | null) => void;
  floorFxRef?: React.RefObject<THREE.Group | null>;
  onFloorFxReady?: (group: THREE.Group | null) => void;
  skinIndex?: number;
  swapDirection?: number;
  onSwapBusyChange?: (busy: boolean) => void;
}

export default function CementBag3D({
  scrollGroupRef,
  onGroupReady,
  onCameraReady,
  floorFxRef,
  onFloorFxReady,
  skinIndex = 0,
  swapDirection = 1,
  onSwapBusyChange,
}: CementBag3DProps) {
  const [enabled, setEnabled] = useState(() => !shouldDeferWebGL());
  const [lowDpr, setLowDpr] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 1023px), (pointer: coarse)").matches
      : false,
  );
  const [mobileLayer, setMobileLayer] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 639px)").matches : false,
  );

  useEffect(() => {
    const evaluate = () => {
      const next = !shouldDeferWebGL();
      setEnabled(next);
      setLowDpr(window.matchMedia("(max-width: 1023px), (pointer: coarse)").matches);
      setMobileLayer(window.matchMedia("(max-width: 639px)").matches);
      if (!next) {
        scrollGroupRef.current = null;
        onGroupReady?.(null);
        onCameraReady?.(null);
        onFloorFxReady?.(null);
      }
    };

    evaluate();

    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqDpr = window.matchMedia("(max-width: 1023px), (pointer: coarse)");
    const mqMobile = window.matchMedia("(max-width: 639px)");

    mqMotion.addEventListener("change", evaluate);
    mqDpr.addEventListener("change", evaluate);
    mqMobile.addEventListener("change", evaluate);
    window.addEventListener("resize", evaluate);

    return () => {
      mqMotion.removeEventListener("change", evaluate);
      mqDpr.removeEventListener("change", evaluate);
      mqMobile.removeEventListener("change", evaluate);
      window.removeEventListener("resize", evaluate);
    };
  }, [scrollGroupRef, onGroupReady, onCameraReady, onFloorFxReady]);

  const handleFloorRef = useCallback(
    (node: THREE.Group | null) => {
      if (floorFxRef) floorFxRef.current = node;
      onFloorFxReady?.(node);
    },
    [floorFxRef, onFloorFxReady],
  );

  // Static fallback: no Canvas — scroll story simply no-ops without group/camera.
  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        maxHeight: "100dvh",
        // Mobile: sit under hero copy (z-50); desktop stays above panel chrome
        zIndex: mobileLayer ? 20 : 40,
        pointerEvents: "none",
      }}
    >
      <Canvas
        camera={{ position: [0, 1.15, 7.25], fov: 30 }}
        gl={{
          antialias: !lowDpr,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          powerPreference: lowDpr ? "low-power" : "high-performance",
        }}
        dpr={lowDpr ? 1 : [1, 2]}
        style={{ pointerEvents: "none", width: "100%", height: "100%" }}
      >
        <Suspense fallback={null}>
          <CameraBridge onCameraReady={onCameraReady} />

          <ambientLight intensity={1.05} />

          <directionalLight position={[6, 9, 7]} intensity={1.9} />

          <directionalLight position={[-4, 4, -2]} intensity={0.75} />

          <pointLight position={[0, 1.5, 4]} intensity={0.55} color="#6ea0ff" />

          {!lowDpr && <Environment preset="studio" />}

          <CementBagModel
            scrollGroupRef={scrollGroupRef}
            onGroupReady={onGroupReady}
            skinIndex={skinIndex}
            swapDirection={swapDirection}
            onSwapBusyChange={onSwapBusyChange}
          />

          {/* Hero-only floor FX — faded out once the bag leaves center */}
          <group ref={handleFloorRef}>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.92, 0]}>
              <circleGeometry args={[2.55, 64]} />
              <meshBasicMaterial color="#6ea0ff" transparent opacity={0.17} />
            </mesh>
          </group>
        </Suspense>
      </Canvas>
    </div>
  );
}
