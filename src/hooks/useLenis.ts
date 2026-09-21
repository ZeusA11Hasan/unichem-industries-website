import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * useLenis
 * --------------------------------------------------------------------------
 * Premium smooth-scrolling foundation (Apple / Linear / Stripe / Framer feel).
 *
 * Disabled on small screens, touch / coarse pointers, and prefers-reduced-motion
 * so phones keep native scrolling. Desktop keeps Lenis + GSAP ticker sync.
 * --------------------------------------------------------------------------
 */

gsap.registerPlugin(ScrollTrigger);

let lenisInstance: Lenis | null = null;

/** Access the active Lenis instance (null until the hook has mounted). */
export function getLenis(): Lenis | null {
  return lenisInstance;
}

function shouldSkipLenis(): boolean {
  if (typeof window === "undefined") return true;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isSmall = window.matchMedia("(max-width: 767px)").matches;
  const isCoarse = window.matchMedia("(pointer: coarse)").matches;
  return reducedMotion || isSmall || isCoarse;
}

export function useLenis() {
  useEffect(() => {
    if (shouldSkipLenis()) {
      lenisInstance = null;
      (window as unknown as { __lenis?: Lenis | null }).__lenis = null;
      return;
    }

    const lenis = new Lenis({
      duration: 5.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.7,
      touchMultiplier: 0.8,
      lerp: 0.08,
    });

    lenisInstance = lenis;
    (window as unknown as { __lenis?: Lenis | null }).__lenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
      lenisInstance = null;
      (window as unknown as { __lenis?: Lenis | null }).__lenis = null;
    };
  }, []);
}
