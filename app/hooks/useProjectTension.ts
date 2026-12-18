"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { materia } from "../lib/materia";
import { SpringValue } from "../lib/spring";

/**
 * Pointer and scroll "tension" for a project card: the title and the preview
 * lean towards the pointer and flow with the scroll velocity, like sand
 * pushed by a gust; the interior panels unfold with staggered springs.
 *
 * Performance:
 * - One shared GSAP ticker callback per visible card; it removes itself as
 *   soon as every spring has settled and the page is still.
 * - The card's box is measured once per hover (and again only after a scroll
 *   or resize moved it), never on every pointermove.
 * - CSS variables are written on the elements that read them (orbit mark,
 *   glint, preview), not on the card: a custom property set on the card would
 *   restyle its whole subtree every frame.
 * - Nothing is written while values are unchanged.
 * - Touch devices skip the pointer part entirely.
 */
export function useProjectTension(
  ref: RefObject<HTMLElement | null>,
  enabled: boolean,
  expanded: boolean,
  index: number,
) {
  useEffect(() => {
    const host = ref.current;
    if (!host || !enabled || matchMedia("(pointer: coarse)").matches) return;
    const title = host.querySelector<HTMLElement>("[data-project-title]");
    const visual = host.querySelector<HTMLElement>("[data-project-visual]");
    const orbit = host.querySelector<HTMLElement>(".work-orbit-mark");
    const glint = host.querySelector<HTMLElement>(".project-visual-glint");
    const panels = Array.from(
      host.querySelectorAll<HTMLElement>("[data-work-panel]"),
    );
    const wave = new SpringValue(0, 105 - Math.min(index, 4) * 9, 18);
    const x = new SpringValue(0, 130, 20);
    const y = new SpringValue(0, 130, 20);
    const energy = new SpringValue(0, 150, 22);
    const reveal = panels.map(
      () => new SpringValue(host.dataset.expanded === "true" ? 1 : 0, 165, 22),
    );

    let visible = false;
    let box: DOMRect | null = null;
    let lastTurn = "";
    let lastEnergy = "";

    const tick = (_time: number, delta: number) => {
      const dt = Math.min(delta, 50) / 1000;
      wave.target = Math.max(-1, Math.min(1, materia.velocity / 40));
      const flow = wave.step(dt);
      const px = x.step(dt);
      const py = y.step(dt);
      const glow = energy.step(dt);
      const moving =
        !wave.settled || !x.settled || !y.settled || !energy.settled;

      if (moving) {
        if (title)
          title.style.transform = `perspective(900px) translate3d(${px * 5}px,${flow * -7}px,${glow * 12}px) rotateX(${flow * 6 - py * 3}deg) rotateY(${px * 5}deg) skewY(${flow * 0.8}deg)`;
        if (visual) {
          visual.style.transform = `perspective(1000px) translate3d(${px * -5}px,${py * -5}px,${glow * 14}px) rotateX(${py * -5 + flow * 2}deg) rotateY(${px * 7}deg)`;
          visual.style.setProperty("--preview-depth", `${(glow * 12).toFixed(2)}px`);
        }
        const turn = `${(flow * 18 + px * 12).toFixed(2)}deg`;
        const light = glow.toFixed(3);
        if (turn !== lastTurn && orbit) orbit.style.setProperty("--work-turn", (lastTurn = turn));
        if (light !== lastEnergy) {
          lastEnergy = light;
          orbit?.style.setProperty("--work-energy", light);
          glint?.style.setProperty("--work-energy", light);
        }
      }
      const willChange = moving ? "transform" : "";
      if (title && title.style.willChange !== willChange) title.style.willChange = willChange;
      if (visual && visual.style.willChange !== willChange) visual.style.willChange = willChange;

      let complete = true;
      reveal.forEach((spring, i) => {
        spring.target = host.dataset.expanded === "true" ? 1 : 0;
        if (spring.settled && spring.value === spring.target) return;
        const progress = spring.step(dt / (1 + i * 0.14));
        panels[i].style.transform =
          `perspective(900px) translate3d(0,${(1 - progress) * (16 + i * 6)}px,0) rotateX(${(1 - progress) * -5}deg)`;
        panels[i].style.willChange = spring.settled ? "" : "transform";
        if (!spring.settled) complete = false;
      });
      if (!moving && complete && Math.abs(materia.velocity) < 0.01)
        gsap.ticker.remove(tick);
    };

    const wake = () => {
      if (visible && document.visibilityState === "visible")
        gsap.ticker.add(tick);
      else gsap.ticker.remove(tick);
    };
    // Scrolling (vertical or the reel) moves the card: re-measure lazily.
    const invalidate = () => {
      box = null;
      wake();
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      box ??= host.getBoundingClientRect();
      x.target = Math.max(-1, Math.min(1, ((event.clientX - box.left) / box.width - 0.5) * 2));
      y.target = Math.max(-1, Math.min(1, ((event.clientY - box.top) / box.height - 0.5) * 2));
      energy.target = 1;
      wake();
    };
    const leave = (event?: Event) => {
      x.target = y.target = 0;
      box = null;
      const focused =
        event?.type === "focusout"
          ? ((event as FocusEvent).relatedTarget as Node | null)
          : document.activeElement;
      energy.target = host.contains(focused) ? 0.45 : 0;
      wake();
    };
    const focus = () => {
      energy.target = 0.45;
      wake();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) x.target = y.target = energy.target = 0;
      wake();
    });
    observer.observe(host);
    host.addEventListener("pointermove", move, { passive: true });
    host.addEventListener("pointerleave", leave);
    host.addEventListener("pointercancel", leave);
    host.addEventListener("focusin", focus);
    host.addEventListener("focusout", leave);
    host.addEventListener("project-tension-update", wake);
    window.addEventListener("scroll", invalidate, { passive: true });
    window.addEventListener("resize", invalidate, { passive: true });
    document.addEventListener("visibilitychange", wake);
    return () => {
      observer.disconnect();
      gsap.ticker.remove(tick);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      host.removeEventListener("pointercancel", leave);
      host.removeEventListener("focusin", focus);
      host.removeEventListener("focusout", leave);
      host.removeEventListener("project-tension-update", wake);
      window.removeEventListener("scroll", invalidate);
      window.removeEventListener("resize", invalidate);
      document.removeEventListener("visibilitychange", wake);
      orbit?.style.removeProperty("--work-turn");
      orbit?.style.removeProperty("--work-energy");
      glint?.style.removeProperty("--work-energy");
      visual?.style.removeProperty("--preview-depth");
      for (const element of [title, visual, ...panels]) {
        if (element) element.style.transform = element.style.willChange = "";
      }
    };
  }, [enabled, index, ref]);
  useEffect(() => {
    ref.current?.dispatchEvent(new Event("project-tension-update"));
  }, [expanded, ref]);
}
