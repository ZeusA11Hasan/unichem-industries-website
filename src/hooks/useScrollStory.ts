import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import React from "react";

gsap.registerPlugin(ScrollTrigger);

/**
 * The scroll‑story hook receives refs to the main page sections. The refs are created with
 * `useRef<HTMLElement>(null)`, which yields a type of `RefObject<HTMLElement | null>`.
 */
interface ScrollStoryRefs {
    heroRef: React.RefObject<HTMLElement | null>;
    aboutRef: React.RefObject<HTMLElement | null>;
    productsRef: React.RefObject<HTMLElement | null>;
    whyRef: React.RefObject<HTMLElement | null>;
    footerRef: React.RefObject<HTMLElement | null>;
    scrollGroupRef: React.RefObject<THREE.Group | null>;
    landedRef?: React.MutableRefObject<boolean>;
    /**
     * Ref to the stage image inside the About section – the visual target for the
     * Hero → About transition.
     */
    // Ref to the stage image inside the About section – the visual target for the Hero → About transition.
    aboutStageRef: React.RefObject<HTMLImageElement | null>;
    // Ref to a product card element – the visual target for the About → Products transition.
    // The first product card is used as the target.
    productTargetRef: React.RefObject<HTMLLIElement | null>;
}

/**
 * Sets up GSAP ScrollTriggers for the cement‑bag narrative.
 *
 * Hero → About transition:
 *   Phase 1 – LIFT:   Bag rises on Y, moves toward camera on Z, slight X tilt.
 *   Phase 2 – TRAVEL: Smooth curved 3D arc to the right side of the About section.
 *                     One full 360° Y rotation. Subtle Z banking for physical weight.
 *   Phase 3 – ARRIVE: Ease back on Z, settle on podium, face LEFT, scale 1.1×,
 *                     small bounce on landing.
 *
 * All transforms target scrollGroupRef (outer THREE.Group) which GSAP controls.
 * The inner hover float (useFrame) is paused once landedRef.current = true.
 */
export function useScrollStory({
    heroRef,
    aboutRef,
    productsRef,
    whyRef,
    footerRef,
    scrollGroupRef,
    landedRef,
    aboutStageRef,
    productTargetRef,
}: ScrollStoryRefs) {
    useEffect(() => {
        // Determine desktop scale vs mobile – shared across timelines
        const isMobile = window.innerWidth < 768;
        const baseScale = isMobile ? 0.82 : 1.05;

        // Convert a client‑pixel coordinate to Three.js world units.
        // The conversion mirrors the original hard‑coded ±3 (X) / ±2 (Y) range.
        const toWorld = (clientX: number, clientY: number) => {
            const ndcX = (clientX / window.innerWidth) * 2 - 1; // -1..1
            const ndcY = -(clientY / window.innerHeight) * 2 + 1; // -1..1
            const worldX = ndcX * 3; // ±3 world units horizontally
            const worldY = ndcY * 2; // ±2 world units vertically
            return { x: worldX, y: worldY };
        };

        const ctx = gsap.context(() => {
            // ──────────────────────────────────────────────────────────────────────
            // HERO → ABOUT  — premium 3D cement‑bag transition
            // ──────────────────────────────────────────────────────────────────────
            // -----------------------------------------------------------------
            // HERO → ABOUT timeline (dynamic target based on aboutStageRef)
            // -----------------------------------------------------------------
            if (heroRef.current && scrollGroupRef?.current && aboutStageRef?.current) {
                const bag = scrollGroupRef.current;

                // Compute target world position from the About stage element
                const stageRect = aboutStageRef.current.getBoundingClientRect();
                const stageCenterX = stageRect.left + stageRect.width / 2;
                const stageCenterY = stageRect.top + stageRect.height / 2;
                const { x: targetX, y: targetY } = toWorld(stageCenterX, stageCenterY);

                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: heroRef.current,
                        start: "top top",
                        end: "bottom top",
                        scrub: 1.2,
                        onLeave: () => {
                            if (landedRef) landedRef.current = true;
                        },
                        onEnterBack: () => {
                            if (landedRef) landedRef.current = false;
                        },
                    },
                });

                // Phase 1 – lift (rise + slight forward tilt)
                tl.to(bag.position, { y: 0.9, z: 1.2, duration: 0.20 }, 0)
                    .to(bag.rotation, { x: -0.22, duration: 0.20 }, 0);

                // Phase 2 – travel to About stage (arc + full 360° spin + subtle Z tilt)
                tl.to(bag.position, {
                    x: targetX,
                    y: targetY,
                    z: 0.4,
                    duration: 0.60,
                    ease: "power2.inOut",
                }, 0.20)
                    .to(bag.rotation, {
                        // 360° spin + final left‑facing (540° total)
                        y: bag.rotation.y + Math.PI * 3,
                        x: -0.08,
                        z: 0.1, // slight Z tilt for visual flair
                        duration: 0.60,
                        ease: "power1.inOut",
                    }, 0.20);

                // Phase 3 – settle on podium (final left‑facing, small bounce)
                tl.to(bag.position, {
                    x: targetX,
                    y: targetY - 0.25, // drop a bit onto the podium
                    z: -0.2,
                    duration: 0.20,
                    ease: "back.out(1.4)",
                }, 0.80)
                    .to(bag.rotation, {
                        y: Math.PI, // ensure final facing left (180°)
                        x: -0.06,
                        z: 0,
                        duration: 0.20,
                        ease: "power3.out",
                    }, 0.80)
                    .to(bag.scale, {
                        x: baseScale * 1.1,
                        y: baseScale * 1.1,
                        z: baseScale * 1.1,
                        duration: 0.20,
                        ease: "back.out(1.7)",
                    }, 0.80);
            }

            // ──────────────────────────────────────────────────────────────────────
            // ABOUT section  — no additional transforms; bag is now on podium
            // ──────────────────────────────────────────────────────────────────────

            // ──────────────────────────────────────────────────────────────────────
            // PRODUCTS — travel from About podium to the active product card
            // ──────────────────────────────────────────────────────────────────────
            if (productsRef.current && scrollGroupRef?.current && productTargetRef?.current) {
                const bag = scrollGroupRef.current;

                // Compute target world position from the product card element
                const prodRect = productTargetRef.current.getBoundingClientRect();
                const prodCenterX = prodRect.left + prodRect.width / 2;
                const prodCenterY = prodRect.top + prodRect.height / 2;
                const { x: targetX, y: targetY } = toWorld(prodCenterX, prodCenterY);

                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: productsRef.current,
                        start: "top 80%",
                        end: "bottom top",
                        scrub: true,
                    },
                });

                // Move across the screen, grow, and add a subtle X‑axis tilt for a floating feel.
                tl.to(bag.position, {
                    x: targetX,
                    y: targetY,
                    z: 0.2, // bring slightly forward for emphasis
                    duration: 0.8,
                    ease: "power2.inOut",
                }, 0)
                    .to(bag.scale, {
                        x: baseScale * 1.8,
                        y: baseScale * 1.8,
                        z: baseScale * 1.8,
                        duration: 0.8,
                        ease: "power2.inOut",
                    }, 0)
                    .to(
                        bag.rotation,
                        {
                            x: 0.2, // slight X rotation for a realistic float
                            y: bag.rotation.y, // preserve current Y orientation (left‑facing)
                            z: 0.1, // subtle Z tilt to keep perspective dynamic
                            duration: 0.8,
                            ease: "power2.inOut",
                        },
                        0,
                    );
            }

            // ──────────────────────────────────────────────────────────────────────
            // WHY UNICHEM — lift from card, move left, reveal another side
            // ──────────────────────────────────────────────────────────────────────
            if (whyRef.current && scrollGroupRef?.current) {
                gsap.to(scrollGroupRef.current, {
                    y: "-=2",
                    x: "-=2",
                    rotationY: "+=0.5",
                    scrollTrigger: {
                        trigger: whyRef.current,
                        start: "top 80%",
                        end: "bottom 20%",
                        scrub: true,
                    },
                });
            }

            // ──────────────────────────────────────────────────────────────────────
            // FOOTER — scale down and fade out before footer enters
            // ──────────────────────────────────────────────────────────────────────
            if (footerRef.current && scrollGroupRef?.current) {
                gsap.to(scrollGroupRef.current, {
                    scale: 0.85,
                    opacity: 0,
                    scrollTrigger: {
                        trigger: footerRef.current,
                        start: "top bottom",
                        end: "top center",
                        scrub: true,
                        onLeave: () => {
                            if (scrollGroupRef?.current) {
                                gsap.set(scrollGroupRef.current, { opacity: 0, scale: 0.85 });
                            }
                        },
                    },
                });
            }
        });

        return () => ctx.revert();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [heroRef, aboutRef, productsRef, whyRef, footerRef]);
}
