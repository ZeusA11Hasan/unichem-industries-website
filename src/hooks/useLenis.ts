import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * useLenis
 * --------------------------------------------------------------------------
 * Premium smooth-scrolling foundation (Apple / Linear / Stripe / Framer feel).
 *
 * This hook wires up Lenis to native page scrolling and synchronizes it with
 * GSAP's ScrollTrigger using the officially recommended integration:
 *
 *   1. Lenis is initialized on the real window/document (NO custom scroll
 *      container) so the navbar, hero, product cards, footer and the Three.js
 *      <Canvas> all keep working exactly as before.
 *   2. Instead of running its own requestAnimationFrame loop, Lenis is driven
 *      by GSAP's ticker. Sharing a single RAF loop guarantees frame-perfect
 *      sync between scroll position and any GSAP timeline / ScrollTrigger,
 *      and keeps rendering at a stable 60 FPS.
 *   3. ScrollTrigger.update() is called on every Lenis scroll event so all
 *      current AND future ScrollTriggers automatically track the smoothed
 *      scroll position.
 *
 * Because this returns the Lenis instance via a module-level ref pattern, any
 * future feature (scroll-driven 3D cement bag, GSAP timelines, section reveals,
 * product reveal animations) can simply attach standard ScrollTriggers and they
 * will "just work" against the Lenis-smoothed scroll.
 * --------------------------------------------------------------------------
 */

// Register the plugin once at module scope (safe to call repeatedly).
gsap.registerPlugin(ScrollTrigger);

// Module-level handle so other parts of the app can read the active instance
// (e.g. future scroll-driven animations that want to call lenis.scrollTo()).
let lenisInstance: Lenis | null = null;

/** Access the active Lenis instance (null until the hook has mounted). */
export function getLenis(): Lenis | null {
    return lenisInstance;
}

export function useLenis() {
    useEffect(() => {
        // ------------------------------------------------------------------
        // 1. Lenis initialization — premium, controlled, cinematic settings.
        // ------------------------------------------------------------------
        const lenis = new Lenis({
            // Higher duration = longer, more elegant momentum glide.
            duration: 5.5,
            // Custom easing curve (exponential ease-out) for a refined, settled stop
            // instead of an abrupt halt — the classic high-end agency feel.
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            // Smooth interpolation for mouse wheel + touchpad / trackpad scrolling.
            smoothWheel: true,
            // Sync touch so trackpad gestures and touch devices share the smoothing.
            // (Lenis v1 renamed `smoothTouch` -> `syncTouch`; this is the equivalent.)
            syncTouch: true,
            // Tame the per-gesture distance so a single touchpad swipe no longer
            // overshoots — this directly fixes the "moves too far / abrupt" problem.
            wheelMultiplier: 0.7,
            touchMultiplier: 0.8,
            lerp: 0.08,
        });

        // Store the instance for external access.
        lenisInstance = lenis;

        // ------------------------------------------------------------------
        // 2. GSAP <-> Lenis sync.
        //    Keep every ScrollTrigger aligned with the smoothed scroll value.
        // ------------------------------------------------------------------
        lenis.on("scroll", ScrollTrigger.update);

        // ------------------------------------------------------------------
        // 3. Single shared RAF loop driven by GSAP's ticker.
        //    GSAP's ticker time is in seconds; Lenis.raf() expects milliseconds.
        // ------------------------------------------------------------------
        const raf = (time: number) => {
            lenis.raf(time * 1000);
        };
        gsap.ticker.add(raf);

        // Disable GSAP's internal lag smoothing so scroll-linked animations stay
        // perfectly in step with Lenis even after a dropped frame.
        gsap.ticker.lagSmoothing(0);

        // ------------------------------------------------------------------
        // Cleanup — fully tear down on unmount to avoid leaks / double loops.
        // ------------------------------------------------------------------
        return () => {
            gsap.ticker.remove(raf);
            lenis.off("scroll", ScrollTrigger.update);
            lenis.destroy();
            lenisInstance = null;
        };
    }, []);
}
