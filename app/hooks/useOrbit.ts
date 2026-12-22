"use client";

import { useEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import { SpringValue } from "../lib/spring";

/** Radians per second it turns by itself: slow enough to read. */
const IDLE = 0.12;
const DRAG = 0.011;

/**
 * The children of a list on a slow ring seen a little from above: the one in
 * front is large and low, the ones behind small and faint. Drag it, throw it,
 * scroll over it or use ← →. `on` lays the ring out; `running` lets it move.
 */
export function useOrbit(ringRef: RefObject<HTMLElement | null>, on: boolean, running: boolean) {
  const live = useRef(running);
  const wake = useRef(() => {});
  useEffect(() => {
    live.current = running;
    wake.current();
  }, [running]);

  useEffect(() => {
    const ring = ringRef.current;
    if (!ring || !on) return;
    const items = Array.from(ring.children) as HTMLElement[];
    const angle = new SpringValue(0, 110, 19);
    const slice = (Math.PI * 2) / items.length;
    let rx = 0;
    let ry = 0;
    let seen = false;
    let focused = false;
    let drag: { id: number; x: number; from: number; speed: number; at: number } | null = null;
    let skipped = 0;

    // A flat transform with the perspective worked out by hand: a real 3D one
    // would keep a compositor layer per name, on screen or not.
    const draw = () =>
      items.forEach((item, i) => {
        const a = i * slice + angle.value;
        const depth = (Math.cos(a) + 1) / 2;
        item.style.transform = `translate(-50%, -50%) translate(${(Math.sin(a) * rx * (0.9 + depth * 0.1)).toFixed(1)}px, ${(
          Math.cos(a) * ry
        ).toFixed(1)}px) scale(${(0.7 + depth * 0.42).toFixed(3)})`;
        item.style.opacity = (0.42 + depth * 0.58).toFixed(2);
        item.style.zIndex = String(Math.round(depth * 10));
      });

    const tick = (_time: number, delta: number) => {
      const idle = !focused && !drag;
      // By itself it is so slow that half the frames look the same.
      if (idle && angle.settled && skipped + delta < 30) {
        skipped += delta;
        return;
      }
      const seconds = Math.min(0.08, (delta + skipped) / 1000);
      skipped = 0;
      if (idle) angle.target += seconds * IDLE;
      angle.step(seconds);
      draw();
      if (!idle && angle.settled) gsap.ticker.remove(tick);
    };
    const go = () => {
      const moving = seen && live.current;
      for (const item of items) item.style.willChange = moving ? "transform" : "";
      if (moving) gsap.ticker.add(tick);
      else gsap.ticker.remove(tick);
    };

    const down = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0 || !live.current) return;
      drag = { id: event.pointerId, x: event.clientX, from: angle.target, speed: 0, at: event.timeStamp };
      ring.setPointerCapture(event.pointerId);
      go();
    };
    const move = (event: PointerEvent) => {
      if (event.pointerId !== drag?.id) return;
      const target = drag.from + (event.clientX - drag.x) * DRAG;
      const seconds = (event.timeStamp - drag.at) / 1000;
      if (seconds > 0) drag.speed = Math.max(-9, Math.min(9, (target - angle.target) / seconds));
      drag.at = event.timeStamp;
      angle.target = target;
      go();
    };
    const up = (event: PointerEvent) => {
      if (event.pointerId !== drag?.id) return;
      // Thrown, it goes on a little; held still before letting go, it doesn't.
      angle.target += drag.speed * 0.3 * Math.exp(-(event.timeStamp - drag.at) / 90);
      drag = null;
      go();
    };
    const wheel = (event: WheelEvent) => {
      if (event.ctrlKey || drag) return;
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      angle.target += Math.max(-160, Math.min(160, delta)) * 0.0015;
      go();
    };
    const key = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      angle.target += event.key === "ArrowRight" ? slice : -slice;
      go();
    };
    const focus = () => {
      focused = true;
    };
    const blur = () => {
      focused = false;
      go();
    };

    const size = new ResizeObserver(() => {
      rx = Math.max(60, (ring.clientWidth - Math.max(...items.map((item) => item.offsetWidth))) / 2);
      ry = ring.clientHeight * 0.31;
      draw();
    });
    const sight = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting;
      go();
    });
    size.observe(ring);
    sight.observe(ring);
    ring.addEventListener("pointerdown", down);
    ring.addEventListener("pointermove", move);
    ring.addEventListener("pointerup", up);
    ring.addEventListener("pointercancel", up);
    ring.addEventListener("wheel", wheel, { passive: true });
    ring.addEventListener("keydown", key);
    ring.addEventListener("focus", focus);
    ring.addEventListener("blur", blur);
    wake.current = go;
    return () => {
      wake.current = () => {};
      size.disconnect();
      sight.disconnect();
      gsap.ticker.remove(tick);
      ring.removeEventListener("pointerdown", down);
      ring.removeEventListener("pointermove", move);
      ring.removeEventListener("pointerup", up);
      ring.removeEventListener("pointercancel", up);
      ring.removeEventListener("wheel", wheel);
      ring.removeEventListener("keydown", key);
      ring.removeEventListener("focus", focus);
      ring.removeEventListener("blur", blur);
      for (const { style } of items) for (const name of ["transform", "opacity", "z-index", "will-change"]) style.removeProperty(name);
    };
  }, [ringRef, on]);
}
