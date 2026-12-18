"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { SpringValue } from "../lib/spring";

/**
 * Variable-font proximity for the hero name (Roboto Flex: wght 100–1000,
 * wdth 25–151). Letters near the pointer grow heavier and wider; letters far
 * from it thin out, so the name reads like sand heaped up by the hand.
 *
 * Each letter gets two leaf custom properties (--prox-w, --prox-g) that the
 * CSS adds to the scroll tension axes; writing them on the letter itself keeps
 * the restyle to that one glyph. Letter centres are measured once per hover
 * and after scroll or resize, never per frame. The ticker sleeps when every
 * spring has settled.
 */
export function useTypeProximity(
  heroRef: RefObject<HTMLElement | null>,
  enabled: boolean,
) {
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || !enabled) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const chars = Array.from(
      hero.querySelectorAll<HTMLElement>("h1 [data-kinetic-char]"),
    );
    if (chars.length === 0) return;

    const springs = chars.map(() => new SpringValue(0, 140, 18));
    let centres: { x: number; y: number }[] | null = null;
    let radius = 200;
    let inside = false;
    let pointerX = 0;
    let pointerY = 0;

    const measure = () => {
      centres = chars.map((char) => {
        const box = char.getBoundingClientRect();
        return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
      });
      const size = parseFloat(getComputedStyle(chars[0]).fontSize) || 160;
      radius = Math.max(140, size * 1.25);
    };

    const tick = (_time: number, delta: number) => {
      const dt = Math.min(delta, 50) / 1000;
      let settled = true;
      for (let i = 0; i < chars.length; i++) {
        const spring = springs[i];
        if (inside && centres) {
          const dx = (pointerX - centres[i].x) / radius;
          const dy = (pointerY - centres[i].y) / (radius * 1.4);
          spring.target = Math.exp(-(dx * dx + dy * dy));
        } else spring.target = -1;
        if (spring.settled && spring.value === spring.target) continue;
        settled = false;
        const f = spring.step(dt);
        // f in [-1, 1]: -1 = resting (no pointer), 0 = far, 1 = under the pointer.
        const near = Math.max(0, f);
        const present = Math.min(1, f + 1);
        chars[i].style.setProperty(
          "--prox-g",
          (present * -110 + near * 260).toFixed(1),
        );
        chars[i].style.setProperty(
          "--prox-w",
          (present * -6 + near * 32).toFixed(2),
        );
      }
      if (settled) gsap.ticker.remove(tick);
    };
    // Springs rest at -1: "no pointer", which maps to zero offset.
    springs.forEach((spring) => {
      spring.value = spring.target = -1;
    });

    const wake = () => gsap.ticker.add(tick);
    const move = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!centres) measure();
      inside = true;
      wake();
    };
    const leave = () => {
      inside = false;
      wake();
    };
    const invalidate = () => {
      centres = null;
    };

    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", leave);
    hero.addEventListener("pointercancel", leave);
    window.addEventListener("scroll", invalidate, { passive: true });
    window.addEventListener("resize", invalidate, { passive: true });
    return () => {
      gsap.ticker.remove(tick);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
      hero.removeEventListener("pointercancel", leave);
      window.removeEventListener("scroll", invalidate);
      window.removeEventListener("resize", invalidate);
      for (const char of chars) {
        char.style.removeProperty("--prox-g");
        char.style.removeProperty("--prox-w");
      }
    };
  }, [heroRef, enabled]);
}
