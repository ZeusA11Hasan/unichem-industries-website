import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React from "react";
import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

interface ScrollStoryRefs {
    aboutRef: React.RefObject<HTMLElement | null>;
    productsRef: React.RefObject<HTMLElement | null>;
    scrollGroup: THREE.Group | null;
}

export function useScrollStory({ aboutRef, productsRef, scrollGroup }: ScrollStoryRefs) {
    useEffect(() => {
        console.log("[useScrollStory] mounted", {
            aboutReady: !!aboutRef.current,
            productsReady: !!productsRef.current,
            groupReady: !!scrollGroup,
        });

        if (!scrollGroup) {
            console.log("[useScrollStory] waiting for THREE.Group before creating ScrollTriggers");
            return;
        }

        const ctx = gsap.context(() => {
            console.log("[useScrollStory] creating ScrollTriggers");

            const heroToAbout = gsap.timeline({
                scrollTrigger: {
                    trigger: aboutRef.current,
                    start: "top 80%",
                    end: "+=1800",
                    scrub: true,
                    markers: true,
                    invalidateOnRefresh: true,
                    onToggle: (self) => console.log("[ScrollTrigger] about active:", self.isActive),
                },
            });

            heroToAbout
                .to(scrollGroup.position, { x: 2.6, y: -0.12, z: 0, duration: 1 }, 0)
                .to(scrollGroup.rotation, { y: 1.0, z: 0.12, duration: -1 }, 0)
                .to(scrollGroup.scale, { x: 0.82, y: 0.82, z: 0.82, duration: 1 }, 0);

            console.log("[useScrollStory] about trigger created", heroToAbout.scrollTrigger);

            const aboutToProducts = gsap.timeline({
                scrollTrigger: {
                    trigger: productsRef.current,
                    start: "top 35%",
                    end: "+=6000",
                    scrub: true,
                    markers: true,
                    invalidateOnRefresh: true,
                    onToggle: (self) => console.log("[ScrollTrigger] products active:", self.isActive),
                },
            });

            aboutToProducts
                .to(scrollGroup.position, { x: 0.58, y: -0.02, z: 0, duration: 2, ease: "power2.out" }, 0)
                .to(scrollGroup.rotation, { y: -0.08, z: -0.01, duration: 2, ease: "power2.out" }, 0)
                .to(scrollGroup.scale, { x: 0.95, y: 0.95, z: 0.95, duration: 2, ease: "power2.out" }, 0)
                .to(scrollGroup.position, { x: 0.42, y: -0.06, z: 0, duration: 5, ease: "power2.out" }, 2)
                .to(scrollGroup.rotation, { y: -0.14, z: -0.02, duration: 5, ease: "power2.out" }, 2)
                .to(scrollGroup.scale, { x: 0.98, y: 0.98, z: 0.98, duration: 5, ease: "power2.out" }, 2)
                .to(scrollGroup.position, { x: 0.35, y: -0.08, z: 0, duration: 10, ease: "power3.out" }, 7)
                .to(scrollGroup.rotation, { y: -0.2, z: -0.03, duration: 10, ease: "power3.out" }, 7)
                .to(scrollGroup.scale, { x: 1, y: 1, z: 1, duration: 10, ease: "power3.out" }, 7)
                .to(scrollGroup.position, { x: 0.35, y: -0.08, z: 0, duration: 12 }, 17)
                .to(scrollGroup.rotation, { y: -0.2, z: -0.03, duration: 12 }, 17)
                .to(scrollGroup.scale, { x: 1, y: 1, z: 1, duration: 12 }, 17);

            console.log("[useScrollStory] products trigger created", aboutToProducts.scrollTrigger);

            ScrollTrigger.refresh();
            console.log("[useScrollStory] refresh complete");
        });

        return () => {
            console.log("[useScrollStory] cleanup");
            ctx.revert();
        };
    }, [aboutRef, productsRef, scrollGroup]);
}
