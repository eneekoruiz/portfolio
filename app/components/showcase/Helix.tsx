"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { useMotionPolicy } from "../../hooks/useMotionEnabled";
import { HelixPainter } from "../../lib/helix";
import { isOverlayOpen } from "../../lib/scroll-lock";
import { SpringValue } from "../../lib/spring";

const MIN_FRAME_MS = 1000 / 60 - 1;
/** Room for the strands to fade out above the first name and under the last. */
const BLEED = 56;

/** The tone, light enough to be seen on a dark page. */
const lighten = (hex: string, by: number) =>
  "#" +
  [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16))
    .map((v) => Math.round(v + (255 - v) * by).toString(16).padStart(2, "0"))
    .join("");

/**
 * What a project is made of, as its DNA: one rung for each technology, right
 * next to its name. It turns slowly, faster with the scroll, and by hand. The
 * name under the pointer, or the one in the middle of the screen, lights its
 * rung. It only draws while it is on screen.
 */
export function Helix({ names, tone }: { names: readonly string[]; tone: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const holderRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const { enabled } = useMotionPolicy();
  const movingRef = useRef(enabled);
  const wakeRef = useRef(() => {});
  useEffect(() => {
    movingRef.current = enabled;
    wakeRef.current();
  }, [enabled]);

  useEffect(() => {
    const box = boxRef.current;
    const holder = holderRef.current;
    const list = listRef.current;
    if (!box || !holder || !list) return;
    // Its own each time: a canvas never gets a lost context back.
    const canvas = document.createElement("canvas");
    const rows = Array.from(list.children) as HTMLElement[];
    let painter: HelixPainter | null = null;
    let raf = 0;
    let last = 0;
    let near = false;
    let width = 0;
    let turn = 0.4;
    let push = 0;
    let scroll = window.scrollY;
    let pointed = -1;
    let marked = -1;
    let drag: { id: number; x: number } | null = null;
    const lit = new SpringValue(0, 120, 20);
    const grow = new SpringValue(0, 90, 18);

    const shape = () => {
      if (!painter || !holder.offsetWidth) return;
      width = holder.offsetWidth;
      const row = list.offsetHeight / rows.length;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      painter.shape(rows.length, row, width, list.offsetHeight + BLEED * 2, scale);
      wake();
    };
    const paintLook = () => {
      const dark = document.documentElement.classList.contains("dark");
      painter?.look({
        strand: lighten(tone, dark ? 0.34 : 0.08),
        other: dark ? "#ebc48c" : "#dfa257",
        page: dark ? "#0b0d10" : "#f2efe8",
      });
      wake();
    };
    const mark = (row: number) => {
      if (row === marked) return;
      rows[marked]?.removeAttribute("data-lit");
      rows[row]?.setAttribute("data-lit", "");
      marked = row;
      grow.target = row < 0 ? 0 : 1;
      if (row >= 0) lit.target = row;
    };
    const frame = (now: number) => {
      raf = 0;
      if (!painter || !near || document.hidden || isOverlayOpen()) {
        last = 0;
        return;
      }
      const gap = last ? now - last : 16;
      if (last && gap < MIN_FRAME_MS) {
        raf = requestAnimationFrame(frame);
        return;
      }
      last = now;
      const seconds = Math.min(0.05, gap / 1000);
      const { top } = list.getBoundingClientRect();
      const row = list.offsetHeight / rows.length;
      const middle = Math.floor((window.innerHeight * 0.5 - top) / row);
      mark(pointed >= 0 ? pointed : middle >= 0 && middle < rows.length ? middle : -1);
      const moving = movingRef.current;
      if (moving) {
        const y = window.scrollY;
        push += (y - scroll) * 0.0042;
        scroll = y;
        const step = push * Math.min(1, seconds * 7);
        push -= step;
        turn += step + (drag ? 0 : seconds * 0.38);
        lit.step(seconds);
        grow.step(seconds);
      } else {
        lit.snap(lit.target);
        grow.snap(grow.target);
      }
      painter.draw(turn, lit.value, grow.value);
      box.dataset.painted = "";
      if (moving) raf = requestAnimationFrame(frame);
      else last = 0;
    };
    const wake = () => {
      if (!raf && near && painter) raf = requestAnimationFrame(frame);
    };
    wakeRef.current = wake;

    const sight = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        scroll = window.scrollY;
        if (near && !painter && !canvas.isConnected) {
          holder.append(canvas);
          painter = HelixPainter.on(canvas);
          shape();
          paintLook();
        }
        wake();
      },
      { rootMargin: "15% 0px" },
    );
    sight.observe(box);
    const size = new ResizeObserver(shape);
    size.observe(list);
    size.observe(holder);
    const theme = new MutationObserver(paintLook);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    const point = (event: PointerEvent) => {
      pointed = event.pointerType === "mouse" ? rows.indexOf((event.target as Element).closest("li") as HTMLElement) : -1;
      wake();
    };
    const away = () => {
      pointed = -1;
      wake();
    };
    const down = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0) return;
      drag = { id: event.pointerId, x: event.clientX };
      holder.setPointerCapture(event.pointerId);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerId !== drag?.id) return;
      const by = (event.clientX - drag.x) / (width * 0.4);
      drag.x = event.clientX;
      if (movingRef.current) push += by;
      else turn += by;
      wake();
    };
    const up = () => {
      drag = null;
    };
    const lost = () => {
      painter = null;
      delete box.dataset.painted;
    };
    canvas.addEventListener("webglcontextlost", lost);
    list.addEventListener("pointerover", point);
    list.addEventListener("pointerleave", away);
    holder.addEventListener("pointerdown", down);
    holder.addEventListener("pointermove", move);
    holder.addEventListener("pointerup", up);
    holder.addEventListener("pointercancel", up);
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("portfolio-overlay-changed", wake);
    document.addEventListener("visibilitychange", wake);
    return () => {
      wakeRef.current = () => {};
      cancelAnimationFrame(raf);
      sight.disconnect();
      size.disconnect();
      theme.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
      list.removeEventListener("pointerover", point);
      list.removeEventListener("pointerleave", away);
      holder.removeEventListener("pointerdown", down);
      holder.removeEventListener("pointermove", move);
      holder.removeEventListener("pointerup", up);
      holder.removeEventListener("pointercancel", up);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("portfolio-overlay-changed", wake);
      document.removeEventListener("visibilitychange", wake);
      rows[marked]?.removeAttribute("data-lit");
      painter?.dispose();
      canvas.remove();
      delete box.dataset.painted;
    };
  }, [names, tone]);

  return (
    <div ref={boxRef} className="helix" dir="ltr" style={{ "--names": names.length } as CSSProperties}>
      <div ref={holderRef} className="helix-glass" aria-hidden="true" />
      <ul ref={listRef}>
        {names.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </div>
  );
}
