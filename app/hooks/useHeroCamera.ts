"use client";

import { useEffect, type RefObject } from "react";
import { SpringValue } from "../lib/spring";
import { getHeroStage } from "../lib/sand/stage";

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const smooth = (k: number) => k * k * (3 - 2 * k);

/**
 * Leaving the hero: as the visitor scrolls away the camera that looks
 * straight down tips towards the horizon, so the name they were reading turns
 * out to be a row of towers on the sand, and is left behind. The interface
 * fades early. A spring follows the scroll, so a wheel's jumps become one
 * movement.
 */
export function useHeroCamera(heroRef: RefObject<HTMLElement | null>, enabled: boolean) {
  useEffect(() => {
    const hero = heroRef.current;
    if (!enabled || !hero) return;
    const ui = Array.from(hero.querySelectorAll<HTMLElement>("[data-cine-ui]"));
    const away = new SpringValue(0, 90, 19);
    let shown = 1;

    const drive = (seconds: number) => {
      const stage = getHeroStage();
      if (!stage) return false;
      away.target = Math.max(0, Math.min(1, window.scrollY / Math.max(1, stage.height)));
      if (seconds > 1) away.snap(away.target);
      else away.step(seconds);
      const p = away.value;
      const k = smooth(Math.min(1, p * 1.25));
      stage.camera.tilt = 54 * k;
      stage.camera.zoom = lerp(1, 1.22, k);
      stage.camera.y = stage.height * 0.1 * k;
      stage.eye.y = lerp(0.95, 0.62, k);
      stage.eye.z = lerp(1300, 1100, k);
      stage.look.depth = lerp(0.2, 0.5, k);
      stage.edge.top = lerp(0.16, 0.3, k);
      // The faster one leaves, the more wind.
      stage.look.gust = Math.min(1, Math.abs(away.velocity) * 0.8);
      const opacity = Math.max(0, 1 - p * 2.6);
      if (Math.abs(opacity - shown) > 0.004 || (opacity !== shown && (opacity === 0 || opacity === 1))) {
        shown = opacity;
        for (const el of ui) el.style.opacity = opacity === 1 ? "" : opacity.toFixed(3);
      }
      return !away.settled;
    };

    const attach = () => {
      const stage = getHeroStage();
      // Once the hero is far behind there is nothing to do, and just asking
      // where the page is has a cost in the middle of a scroll.
      if (!stage?.near) return;
      stage.drive = drive;
      stage.wake();
    };
    attach();
    window.addEventListener("scroll", attach, { passive: true });
    return () => {
      window.removeEventListener("scroll", attach);
      const stage = getHeroStage();
      if (stage?.drive === drive) {
        stage.drive = null;
        stage.rest();
      }
      for (const el of ui) el.style.removeProperty("opacity");
    };
  }, [heroRef, enabled]);
}
