"use client";

import { useEffect, type RefObject } from "react";

/** Minimum time between two ripples on the same card. */
const COOLDOWN_MS = 280;

/**
 * Sand ripple for project cards: touching a card draws rings in it, like a
 * finger pressed into the sand of the hero. Also played from the centre when
 * the reel settles on a card ("reel-settle" event from Projects).
 *
 * The ring layer is pre-rendered by CSS (`.work-sand-ripple`); each ripple is
 * one Web Animations API run of transform + opacity, so it stays on the
 * compositor, never triggers layout and needs no React state or cleanup
 * beyond cancelling the running animation.
 */
export function useSandRipple(
  hostRef: RefObject<HTMLElement | null>,
  enabled: boolean,
) {
  useEffect(() => {
    const host = hostRef.current;
    if (!host || !enabled) return;
    const ripple = host.querySelector<HTMLElement>(".work-sand-ripple");
    if (!ripple || typeof ripple.animate !== "function") return;

    let last = 0;
    let running: Animation | null = null;

    const play = (x: number, y: number, strength: number) => {
      const now = performance.now();
      if (now - last < COOLDOWN_MS) return;
      last = now;
      running?.cancel();
      // Positioning is part of the transform, so the ring never touches layout.
      const at = `translate3d(${x}px, ${y}px, 0)`;
      running = ripple.animate(
        [
          { transform: `${at} scale(0.15)`, opacity: 0.9 * strength },
          { transform: `${at} scale(1)`, opacity: 0.45 * strength, offset: 0.45 },
          { transform: `${at} scale(1.6)`, opacity: 0 },
        ],
        { duration: 1300, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
      );
      running.onfinish = () => {
        running = null;
      };
    };

    // One layout read per gesture, before any write of this frame.
    const local = (event: PointerEvent) => {
      const box = host.getBoundingClientRect();
      return [event.clientX - box.left, event.clientY - box.top] as const;
    };
    const onEnter = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const [x, y] = local(event);
      play(x, y, 0.6);
    };
    const onDown = (event: PointerEvent) => {
      const [x, y] = local(event);
      play(x, y, 1);
    };
    const onSettle = () => {
      play(host.offsetWidth / 2, host.offsetHeight / 2, 0.75);
    };

    host.addEventListener("pointerenter", onEnter);
    host.addEventListener("pointerdown", onDown, { passive: true });
    host.addEventListener("reel-settle", onSettle);
    return () => {
      running?.cancel();
      host.removeEventListener("pointerenter", onEnter);
      host.removeEventListener("pointerdown", onDown);
      host.removeEventListener("reel-settle", onSettle);
    };
  }, [hostRef, enabled]);
}
