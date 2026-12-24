"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { useMotionEnabled } from "./useMotionEnabled";

/** While a card slides in, the ones it passes don't count as the current one. */
const SLIDE_MS = 700;
/** A drag this long changes card, however slowly it ends. */
const FLICK_PX = 70;

/**
 * A row of cards that scrolls sideways by itself: finger, trackpad, buttons,
 * ← → or a drag with the mouse. The page's own scroll is never borrowed.
 */
export function useReel(trackRef: RefObject<HTMLElement | null>, first = 0) {
  const motion = useMotionEnabled();
  const [index, setIndex] = useState(first);
  /** Where it is heading, so that two quick presses move two cards. */
  const goal = useRef(first);
  const busyUntil = useRef(0);

  const slide = useCallback(
    (to: number, behavior: ScrollBehavior = motion ? "smooth" : "instant") => {
      const row = trackRef.current;
      if (!row) return;
      const next = Math.max(0, Math.min(row.children.length - 1, to));
      const style = getComputedStyle(row);
      const pad = parseFloat(style.scrollPaddingInlineStart) || 0;
      const box = row.getBoundingClientRect();
      const card = row.children[next].getBoundingClientRect();
      goal.current = next;
      busyUntil.current = performance.now() + (behavior === "smooth" ? SLIDE_MS : 0);
      // To a place, not by a distance: that would stop at the first card it passes.
      row.scrollTo({
        left: row.scrollLeft + (style.direction === "rtl" ? card.right - box.right + pad : card.left - box.left - pad),
        behavior,
      });
    },
    [motion, trackRef],
  );

  useLayoutEffect(() => {
    if (first > 0) slide(first, "instant");
    // Only where it starts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const row = trackRef.current;
    if (!row) return;
    const cards = Array.from(row.children);
    const observer = new IntersectionObserver(
      (entries) => {
        const seen = entries.find(({ isIntersecting }) => isIntersecting);
        if (!seen) return;
        const i = cards.indexOf(seen.target);
        setIndex(i);
        if (performance.now() > busyUntil.current) goal.current = i;
      },
      { root: row, threshold: 0.6 },
    );
    for (const card of cards) observer.observe(card);
    return () => observer.disconnect();
  }, [trackRef]);

  // Touch and trackpads scroll by themselves; a mouse grabs the row.
  useEffect(() => {
    const row = trackRef.current;
    if (!row) return;
    let from: { x: number; left: number } | null = null;
    let moved = false;
    let settle: ReturnType<typeof setTimeout> | undefined;
    const down = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      if ((event.target as Element).closest("a, button, [data-no-drag]")) return;
      from = { x: event.clientX, left: row.scrollLeft };
      moved = false;
    };
    const move = (event: PointerEvent) => {
      if (!from) return;
      const dx = event.clientX - from.x;
      if (!moved && Math.abs(dx) < 6) return;
      if (!moved) {
        moved = true;
        clearTimeout(settle);
        row.dataset.dragging = "";
        row.setPointerCapture(event.pointerId);
      }
      row.scrollLeft = from.left - dx;
    };
    const up = (event: PointerEvent) => {
      if (!from) return;
      const dx = (event.clientX - from.x) * (getComputedStyle(row).direction === "rtl" ? -1 : 1);
      from = null;
      if (!moved) return;
      slide(goal.current + (Math.abs(dx) > FLICK_PX ? -Math.sign(dx) : 0));
      settle = setTimeout(() => delete row.dataset.dragging, SLIDE_MS);
    };
    // The click that ends a drag is not a click.
    const click = (event: MouseEvent) => {
      if (!moved) return;
      moved = false;
      event.preventDefault();
      event.stopPropagation();
    };
    row.addEventListener("pointerdown", down);
    row.addEventListener("pointermove", move);
    row.addEventListener("pointerup", up);
    row.addEventListener("pointercancel", up);
    row.addEventListener("click", click, { capture: true });
    return () => {
      clearTimeout(settle);
      row.removeEventListener("pointerdown", down);
      row.removeEventListener("pointermove", move);
      row.removeEventListener("pointerup", up);
      row.removeEventListener("pointercancel", up);
      row.removeEventListener("click", click, { capture: true });
    };
  }, [slide, trackRef]);

  // ← and → while the row is what is on screen.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const row = trackRef.current;
      if (!row || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if ((event.target as Element).closest?.("input, textarea, select, [tabindex='0'], [role='dialog']")) return;
      const { top, bottom } = row.getBoundingClientRect();
      if (Math.min(bottom, innerHeight) - Math.max(top, 0) < innerHeight * 0.5) return;
      event.preventDefault();
      const forward = (event.key === "ArrowRight") !== (getComputedStyle(row).direction === "rtl");
      slide(goal.current + (forward ? 1 : -1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [slide, trackRef]);

  const step = useCallback((by: 1 | -1) => slide(goal.current + by), [slide]);
  return { index, slide, step };
}
