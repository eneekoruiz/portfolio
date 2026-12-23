"use client";

import { useEffect, type RefObject } from "react";

/**
 * The stage inside leans towards the mouse. Only two custom properties
 * change, on the stage itself, and CSS does the easing (showcase.css).
 */
export function useTilt(ref: RefObject<HTMLElement | null>, enabled = true) {
  useEffect(() => {
    const el = ref.current;
    const stage = el?.querySelector<HTMLElement>(".stage");
    if (!el || !stage || !enabled || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let frame = 0;
    let x = 0;
    let y = 0;
    const paint = () => {
      frame = 0;
      stage.style.setProperty("--tx", x.toFixed(3));
      stage.style.setProperty("--ty", y.toFixed(3));
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = el.getBoundingClientRect();
      x = ((event.clientX - box.left) / box.width - 0.5) * 2;
      y = ((event.clientY - box.top) / box.height - 0.5) * 2;
      queue();
    };
    const leave = () => {
      x = y = 0;
      queue();
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      stage.style.removeProperty("--tx");
      stage.style.removeProperty("--ty");
    };
  }, [ref, enabled]);
}
