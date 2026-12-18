"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-driven camera for the hero. While the visitor scrolls away, the name
 * tips back and recedes into depth like a title card, and the sand floor tilts
 * towards the horizon. Transforms and opacity only, scrubbed against scroll.
 */
export function useHeroCamera(
  heroRef: RefObject<HTMLElement | null>,
  enabled: boolean,
) {
  useEffect(() => {
    const hero = heroRef.current;
    if (!enabled || !hero) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const camera = hero.querySelector<HTMLElement>("[data-hero-camera]");
    const ground = hero.querySelector<HTMLElement>("[data-hero-ground]");
    const ui = hero.querySelectorAll<HTMLElement>("[data-cine-ui]");
    if (!camera || !ground) return;

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: 0.6,
      },
    });
    tl.fromTo(
      camera,
      { rotationX: 0, z: 0, yPercent: 0, opacity: 1 },
      { rotationX: 32, z: -320, yPercent: -18, opacity: 0.25 },
      0,
    )
      .fromTo(
        ground,
        { rotationX: 0, scale: 1 },
        { rotationX: 38, scale: 1.35 },
        0,
      )
      .fromTo(ui, { opacity: 1 }, { opacity: 0, duration: 0.45 }, 0);

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
      gsap.set([camera, ground, ...ui], {
        clearProps: "transform,opacity",
      });
    };
  }, [heroRef, enabled]);
}
