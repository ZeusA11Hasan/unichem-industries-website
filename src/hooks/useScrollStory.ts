import { useEffect } from "react";
import type React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import { elementPointToWorld } from "../utils/domToWorld";

gsap.registerPlugin(ScrollTrigger);

interface ScrollStoryRefs {
  heroRef: React.RefObject<HTMLElement | null>;
  aboutRef: React.RefObject<HTMLElement | null>;
  stageRef: React.RefObject<HTMLElement | null>;
  thermaCardRef: React.RefObject<HTMLElement | null>;
  thermaSlotRef: React.RefObject<HTMLElement | null>;
  scrollGroup: THREE.Group | null;
  camera: THREE.Camera | null;
  floorFx: THREE.Group | null;
}

function smoothstep(t: number) {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
}

function easeInOutCubic(t: number) {
  const x = Math.min(1, Math.max(0, t));
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

const FLOOR_OPACITY = 0.17;

function applyFloorFade(group: THREE.Group | null, amount: number) {
  if (!group) return;
  const a = Math.min(1, Math.max(0, amount));
  const opacity = FLOOR_OPACITY * a;
  group.visible = opacity > 0.002;
  group.scale.setScalar(0.82 + 0.18 * a);
  group.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh) return;
    const mat = mesh.material as THREE.MeshBasicMaterial;
    if (mat && "opacity" in mat) {
      mat.transparent = true;
      mat.opacity = opacity;
      mat.needsUpdate = true;
    }
  });
}

/**
 * Continuous yaw keyframes (never wrap / snap mid-story).
 * Hero → About (+360°) → Cart (+360° to front). Holds keep arrival angle.
 */
const YAW_HERO = -0.55;
const YAW_ABOUT = YAW_HERO + Math.PI * 2; // +360°, continuous, same visual angle
const YAW_CART = YAW_ABOUT + Math.PI * 2 + (0 - YAW_HERO); // +360° to front (≡ 0)

/**
 * Desktop remap:
 * - Long About hold so stage placement stays undisturbed
 * - Compressed About→Cart window = fast continuous 360, then park centered in card
 */
function stickyRemap(p: number): number {
  const ARRIVE_ABOUT = 0.22;
  const LEAVE_ABOUT = 0.55;
  const ARRIVE_THERMA = 0.78;

  // Hero → About
  if (p <= 0.22) {
    return ARRIVE_ABOUT * (p / 0.22);
  }
  // HOLD on About stage (most of About viewing time)
  if (p <= 0.55) {
    return ARRIVE_ABOUT + (LEAVE_ABOUT - ARRIVE_ABOUT) * ((p - 0.22) / 0.33);
  }
  // FAST 360 into cart — short raw scroll covers full spin + travel
  if (p <= 0.72) {
    const t = (p - 0.55) / 0.17;
    return LEAVE_ABOUT + (ARRIVE_THERMA - LEAVE_ABOUT) * t;
  }
  // Park in product card
  return ARRIVE_THERMA + (1 - ARRIVE_THERMA) * ((p - 0.72) / 0.28);
}

function stickyRemapMobile(p: number): number {
  const ARRIVE_ABOUT = 0.45;
  if (p <= 0.55) {
    return ARRIVE_ABOUT * (p / 0.55);
  }
  return ARRIVE_ABOUT + (1 - ARRIVE_ABOUT) * ((p - 0.55) / 0.45);
}

const BAG_WIDTH_AT_SCALE_1 = 2.15;

function scaleToElementWidth(
  el: HTMLElement,
  camera: THREE.Camera,
  fraction: number,
  min: number,
  max: number,
): number {
  const left = elementPointToWorld(el, camera, { offsetX: 0.12, offsetY: 0.5 });
  const right = elementPointToWorld(el, camera, { offsetX: 0.88, offsetY: 0.5 });
  const worldW = left.distanceTo(right);
  const s = (worldW * fraction) / BAG_WIDTH_AT_SCALE_1;
  return Math.min(max, Math.max(min, s));
}

function isMobileViewport() {
  return typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;
}

/**
 * Hero → About (+1 continuous turn) → Cart (+1 continuous turn to front).
 * Hold phases freeze at the arrival yaw — never snap back (that looked like a skin flip).
 */
export function useScrollStory({
  heroRef,
  aboutRef,
  stageRef,
  thermaCardRef,
  thermaSlotRef,
  scrollGroup,
  camera,
  floorFx,
}: ScrollStoryRefs) {
  useEffect(() => {
    if (!scrollGroup || !camera) return;

    const hero = heroRef.current;
    const about = aboutRef.current;
    const stage = stageRef.current;
    if (!hero || !about || !stage) return;

    const heroPos = new THREE.Vector3(0, 0, 0);
    const heroPosMobile = new THREE.Vector3(0, 0.35, 0);
    const aboutPos = new THREE.Vector3();
    const thermaPos = new THREE.Vector3();
    const tmp = new THREE.Vector3();

    const HERO_SCALE = 1;
    const HERO_SCALE_MOBILE = 0.7;
    const ARRIVE_ABOUT = 0.22;
    const LEAVE_ABOUT = 0.55;
    const ARRIVE_THERMA = 0.78;
    const MOBILE_ARRIVE_ABOUT = 0.45;

    let st: ScrollTrigger | null = null;
    const proxy = { p: 0 };

    /** Position/scale ease; yaw lerps absolute continuous keyframes (linear). */
    const poseTravel = (
      t: number,
      from: THREE.Vector3,
      to: THREE.Vector3,
      fromScale: number,
      toScale: number,
      fromYaw: number,
      toYaw: number,
    ) => {
      const move = easeInOutCubic(t);
      const spinT = Math.min(1, Math.max(0, t));
      tmp.copy(from).lerp(to, move);
      return {
        x: tmp.x,
        y: tmp.y,
        z: tmp.z,
        s: fromScale + (toScale - fromScale) * move,
        yaw: fromYaw + (toYaw - fromYaw) * spinT,
      };
    };

    const applyPoseDesktop = (rawProgress: number, active: boolean) => {
      const thermaCard = thermaCardRef.current;
      const thermaSlot = thermaSlotRef.current;
      if (!thermaCard || !thermaSlot) return;

      if (!active) {
        scrollGroup.visible = false;
        applyFloorFade(floorFx, 0);
        return;
      }

      scrollGroup.visible = true;
      const progress = stickyRemap(rawProgress);

      aboutPos.copy(elementPointToWorld(stage, camera, { offsetX: 0.5, offsetY: 0.5 }));
      thermaPos.copy(elementPointToWorld(thermaSlot, camera, { offsetX: 0.5, offsetY: 0.5 }));

      const podiumSizeEl =
        about.querySelector<HTMLElement>('[data-bag-size="podium"]') ?? stage;
      const thermaSizeEl =
        thermaCard.querySelector<HTMLElement>('[data-bag-size="therma"]') ?? thermaCard;

      const ABOUT_SCALE = scaleToElementWidth(podiumSizeEl, camera, 0.85, 0.7, 0.92);
      // Fit centered inside ThermaScreed image — not oversized / floating
      const THERMA_SCALE = scaleToElementWidth(thermaSizeEl, camera, 0.9, 0.85, 1.2);

      aboutPos.y += 0.15 * ABOUT_SCALE + 0.55;
      aboutPos.x -= 0.05;
      // True center of the product image slot
      thermaPos.y += 0.02 * THERMA_SCALE;

      let x: number;
      let y: number;
      let z: number;
      let s: number;
      let yaw: number;

      if (progress <= ARRIVE_ABOUT) {
        // Spin 1 — Hero → About (+360°, continuous)
        const t = progress / ARRIVE_ABOUT;
        ({ x, y, z, s, yaw } = poseTravel(
          t,
          heroPos,
          aboutPos,
          HERO_SCALE,
          ABOUT_SCALE,
          YAW_HERO,
          YAW_ABOUT,
        ));
      } else if (progress <= LEAVE_ABOUT) {
        // Hold at About — keep YAW_ABOUT (do not snap to YAW_HERO)
        const holdT = (progress - ARRIVE_ABOUT) / (LEAVE_ABOUT - ARRIVE_ABOUT);
        const settle = 1 - Math.pow(1 - Math.min(1, holdT * 2.5), 3);
        tmp.copy(aboutPos);
        if (settle < 1) tmp.y += (1 - settle) * 0.06;
        x = tmp.x;
        y = tmp.y;
        z = tmp.z;
        s = ABOUT_SCALE;
        yaw = YAW_ABOUT;
      } else if (progress <= ARRIVE_THERMA) {
        // Spin 2 — fast continuous +360° into cart card, then park front-facing
        const t = (progress - LEAVE_ABOUT) / (ARRIVE_THERMA - LEAVE_ABOUT);
        ({ x, y, z, s, yaw } = poseTravel(
          t,
          aboutPos,
          thermaPos,
          ABOUT_SCALE,
          THERMA_SCALE,
          YAW_ABOUT,
          YAW_CART,
        ));
      } else {
        // Hold centered in product card — YAW_CART (front, continuous)
        tmp.copy(thermaPos);
        x = tmp.x;
        y = tmp.y;
        z = tmp.z;
        s = THERMA_SCALE;
        yaw = YAW_CART;
      }

      scrollGroup.position.set(x, y, z);
      scrollGroup.scale.setScalar(s);
      scrollGroup.rotation.set(0, yaw, 0);

      applyFloorFade(floorFx, 1 - smoothstep(rawProgress / 0.18));
    };

    const applyPoseMobile = (rawProgress: number, active: boolean) => {
      if (!active) {
        scrollGroup.visible = false;
        applyFloorFade(floorFx, 0);
        return;
      }

      scrollGroup.visible = true;
      const progress = stickyRemapMobile(rawProgress);

      const heroSlot =
        hero.querySelector<HTMLElement>('[data-bag-target="hero"]') ?? null;
      if (heroSlot) {
        heroPosMobile.copy(
          elementPointToWorld(heroSlot, camera, { offsetX: 0.5, offsetY: 0.5 }),
        );
      } else {
        heroPosMobile.set(0, 0.35, 0);
      }

      aboutPos.copy(elementPointToWorld(stage, camera, { offsetX: 0.5, offsetY: 0.5 }));

      const podiumSizeEl =
        about.querySelector<HTMLElement>('[data-bag-size="podium"]') ?? stage;
      const ABOUT_SCALE = scaleToElementWidth(podiumSizeEl, camera, 0.8, 0.55, 0.85);
      const HERO_SCALE_FIT = heroSlot
        ? scaleToElementWidth(heroSlot.parentElement ?? heroSlot, camera, 0.55, 0.55, 0.78)
        : HERO_SCALE_MOBILE;

      aboutPos.y += 0.15 * ABOUT_SCALE + 0.45;
      aboutPos.x -= 0.05;

      let x: number;
      let y: number;
      let z: number;
      let s: number;
      let yaw: number;

      if (progress <= MOBILE_ARRIVE_ABOUT) {
        const t = progress / MOBILE_ARRIVE_ABOUT;
        ({ x, y, z, s, yaw } = poseTravel(
          t,
          heroPosMobile,
          aboutPos,
          HERO_SCALE_FIT,
          ABOUT_SCALE,
          YAW_HERO,
          YAW_ABOUT,
        ));
      } else {
        const holdT = (progress - MOBILE_ARRIVE_ABOUT) / (1 - MOBILE_ARRIVE_ABOUT);
        const settle = 1 - Math.pow(1 - Math.min(1, holdT * 3), 3);
        tmp.copy(aboutPos);
        if (settle < 1) tmp.y += (1 - settle) * 0.06;
        x = tmp.x;
        y = tmp.y;
        z = tmp.z;
        s = ABOUT_SCALE;
        yaw = YAW_ABOUT;
      }

      scrollGroup.position.set(x, y, z);
      scrollGroup.scale.setScalar(s);
      scrollGroup.rotation.set(0, yaw, 0);

      if (floorFx) {
        const heroBlend = 1 - Math.min(1, progress / MOBILE_ARRIVE_ABOUT);
        floorFx.position.set(x * heroBlend, y * heroBlend, 0);
        applyFloorFade(floorFx, 1 - smoothstep(rawProgress / 0.22));
      }
    };

    const buildTrigger = () => {
      st?.kill();
      st = null;
      proxy.p = 0;

      const mobile = isMobileViewport();
      const applyPose = mobile ? applyPoseMobile : applyPoseDesktop;

      if (!mobile) {
        const thermaCard = thermaCardRef.current;
        const thermaSlot = thermaSlotRef.current;
        if (!thermaCard || !thermaSlot) return;
      }

      st = ScrollTrigger.create({
        trigger: hero,
        start: "top top",
        endTrigger: mobile ? about : thermaCardRef.current!,
        // Bag finishes fast-360 + seats while ThermaScreed card is centered
        end: mobile ? "bottom top" : "center center",
        scrub: mobile ? 0.55 : 0.5,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          proxy.p = self.progress;
          applyPose(self.progress, true);
        },
        onLeave: () => {
          applyPose(1, false);
        },
        onEnterBack: () => {
          applyPose(proxy.p, true);
        },
        onRefresh: (self) => {
          if (self.progress >= 1 && self.direction === 1 && !self.isActive) {
            applyPose(1, false);
          } else {
            applyPose(self.progress, self.isActive || self.progress < 1);
          }
        },
      });

      applyPose(st.progress, st.isActive || st.progress < 1);
    };

    buildTrigger();

    const mq = window.matchMedia("(max-width: 767px)");
    const onBreakpoint = () => {
      buildTrigger();
      ScrollTrigger.refresh();
    };
    mq.addEventListener("change", onBreakpoint);

    const onResize = () => {
      ScrollTrigger.refresh();
      if (st) {
        const applyPose = isMobileViewport() ? applyPoseMobile : applyPoseDesktop;
        applyPose(st.progress, st.isActive || st.progress < 1);
      }
    };
    window.addEventListener("resize", onResize);

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    const refreshTimer2 = window.setTimeout(() => ScrollTrigger.refresh(), 1200);

    return () => {
      window.clearTimeout(refreshTimer);
      window.clearTimeout(refreshTimer2);
      window.removeEventListener("resize", onResize);
      mq.removeEventListener("change", onBreakpoint);
      st?.kill();
      scrollGroup.visible = true;
      scrollGroup.position.set(0, 0, 0);
      scrollGroup.scale.setScalar(1);
      scrollGroup.rotation.set(0, YAW_HERO, 0);
      if (floorFx) applyFloorFade(floorFx, 1);
    };
  }, [
    heroRef,
    aboutRef,
    stageRef,
    thermaCardRef,
    thermaSlotRef,
    scrollGroup,
    camera,
    floorFx,
  ]);
}
