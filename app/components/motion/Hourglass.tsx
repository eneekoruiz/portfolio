"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import { useMotionPolicy } from "../../hooks/useMotionEnabled";
import { isOverlayOpen } from "../../lib/body-scroll-lock";
import { onFirstSight } from "../../lib/first-sight";
import { Hourglass as Glass } from "../../lib/sand/hourglass";
import { HourglassPainter } from "../../lib/sand/hourglass-painter";
import { SpringValue } from "../../lib/spring";

/** Halves of the glass that fit in half the canvas: it turns, and has a shadow. */
const ROOM = 1.36;
const MIN_FRAME_MS = 1000 / 60 - 1;
/** A drag starts here; less is a tap, which turns it over. */
const DRAG_PX = 6;

/**
 * An hourglass one can pick up. A tap turns it over, a drag turns it as far
 * as the finger goes, and the sand does what sand does (lib/sand/hourglass).
 * It turns over by itself the first time it is seen. `onRun` hears how much
 * of the sand has come down, 0 to 1.
 *
 * It draws while something moves and it is on screen, 60 times a second at
 * most, and then rests on one sharp frame.
 */
export function Hourglass({ label, onRun }: { label: string; onRun: (done: number) => void }) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const flipRef = useRef<(way: 1 | -1) => void>(() => {});
  const { allowed, enabled } = useMotionPolicy();
  const enabledRef = useRef(enabled);
  const runRef = useRef(onRun);
  useEffect(() => {
    enabledRef.current = enabled;
    runRef.current = onRun;
  });

  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;
    // Its own each time: a canvas never gets a lost context back.
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    button.append(canvas);
    const glass = new Glass();
    const lookX = new SpringValue(0, 50, 13);
    const lookY = new SpringValue(0, 50, 13);
    const coarse = matchMedia("(pointer: coarse)").matches;
    let painter: HourglassPainter | null = null;
    let raf = 0;
    let last = 0;
    let clock = 0;
    let near = false;
    let dead = false;
    let side = 0;
    let drawn = 0;
    let slow = 0;
    let settle = 0;
    const sharp = () => Math.min(window.devicePixelRatio || 1, 2);
    let scale = Math.min(sharp(), coarse ? 1.5 : 1.75);
    // Standing still it says more with the sand halfway.
    if (allowed) glass.settle(1);
    else glass.settle(0.45);
    runRef.current(1);

    const paint = (at: number) => {
      if (!painter?.able || !side) return;
      const pixels = Math.round(side * at);
      if (pixels !== drawn) painter.size((drawn = pixels), pixels);
      painter.draw(glass, pixels / 2 / ROOM, [lookX.value, lookY.value], clock);
      button.dataset.painted = "";
    };

    const frame = (now: number) => {
      raf = 0;
      if (dead || !near || document.hidden || isOverlayOpen()) {
        last = 0;
        return;
      }
      const gap = last ? now - last : 16;
      if (last && gap < MIN_FRAME_MS) {
        raf = requestAnimationFrame(frame);
        return;
      }
      last = now;
      // A device that cannot keep up gets fewer pixels, not fewer frames.
      slow = gap > 24 ? slow + 1 : Math.max(0, slow - 0.2);
      if (slow > 14 && scale > 0.75) {
        scale = Math.max(0.75, scale * 0.8);
        slow = 0;
      }
      const seconds = Math.min(gap, 100) / 1000;
      clock += seconds;
      let moving = glass.step(seconds);
      for (const spring of [lookX, lookY]) {
        if (spring.settled) continue;
        spring.step(seconds);
        moving = true;
      }
      runRef.current(glass.done);
      clearTimeout(settle);
      paint(scale);
      if (moving) raf = requestAnimationFrame(frame);
      else {
        last = 0;
        settle = window.setTimeout(() => !raf && paint(sharp()), 140);
      }
    };
    const wake = () => {
      if (!raf && !dead) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (painter) return;
      painter = HourglassPainter.create(canvas);
      if (!painter) {
        button.dataset.none = "";
        return;
      }
      // Without a GPU each frame is work for the CPU: smaller ones.
      if (painter.software) scale = 0.6;
      painter.onReady = () => (allowed ? wake() : paint(sharp()));
      painter.compile();
    };

    const sight = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        if (!near) return;
        start();
        if (allowed) wake();
      },
      { rootMargin: "30% 0px" },
    );
    sight.observe(button);
    const resizes = new ResizeObserver(([entry]) => {
      side = entry.contentRect.width;
      if (!raf) paint(sharp());
    });
    resizes.observe(canvas);
    const theme = new MutationObserver(() => (raf ? undefined : paint(sharp())));
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    const undo = [() => sight.disconnect(), () => resizes.disconnect(), () => theme.disconnect()];
    const on = <T extends Event>(target: EventTarget, type: string, run: (event: T) => void) => {
      target.addEventListener(type, run as EventListener, { passive: true });
      undo.push(() => target.removeEventListener(type, run as EventListener));
    };
    on(document, "visibilitychange", wake);
    on(window, "portfolio-overlay-changed", wake);

    if (allowed) {
      const flip = (way: 1 | -1) => {
        glass.flip(way);
        wake();
      };
      flipRef.current = flip;
      undo.push(onFirstSight(button, 0.62, () => enabledRef.current && flip(1)));

      // The finger pulls the point it holds around the middle of the glass.
      let grip: { id: number; x: number; y: number; far: number; angle: number } | null = null;
      on<PointerEvent>(button, "pointerdown", (event) => {
        if (event.button) return;
        grip = { id: event.pointerId, x: event.clientX, y: event.clientY, far: 0, angle: glass.angle };
        delete button.dataset.held;
      });
      on<PointerEvent>(window, "pointermove", (event) => {
        if (!coarse && near) {
          lookX.target = (event.clientX / innerWidth) * 2 - 1;
          lookY.target = (event.clientY / innerHeight) * 2 - 1;
          wake();
        }
        if (grip?.id !== event.pointerId) return;
        const box = button.getBoundingClientRect();
        const [dx, dy] = [event.clientX - grip.x, event.clientY - grip.y];
        const x = grip.x - box.left - box.width / 2;
        const y = grip.y - box.top - box.height / 2;
        grip.x = event.clientX;
        grip.y = event.clientY;
        grip.far += Math.hypot(dx, dy);
        if (grip.far < DRAG_PX) return;
        if (!("held" in button.dataset)) {
          button.dataset.held = "";
          button.setPointerCapture(event.pointerId);
        }
        grip.angle += (x * dy - y * dx) / Math.max(x * x + y * y, (box.height * 0.22) ** 2);
        glass.hold(grip.angle);
        wake();
      });
      const drop = (event: PointerEvent) => {
        if (grip?.id !== event.pointerId) return;
        grip = null;
        if (!("held" in button.dataset)) return;
        glass.release();
        wake();
        // After the click that follows it, which must not turn it again.
        setTimeout(() => delete button.dataset.held, 0);
      };
      on(window, "pointerup", drop);
      on(window, "pointercancel", drop);
    }

    return () => {
      dead = true;
      flipRef.current = () => {};
      cancelAnimationFrame(raf);
      clearTimeout(settle);
      for (const stop of undo) stop();
      painter?.destroy();
      canvas.remove();
      delete button.dataset.painted;
    };
  }, [allowed]);

  const tap = (event: MouseEvent<HTMLButtonElement>) => {
    const button = event.currentTarget;
    if ("held" in button.dataset) return;
    const box = button.getBoundingClientRect();
    // Pushed on its left it turns left; by the keyboard, to the right.
    flipRef.current(event.detail && event.clientX < box.left + box.width / 2 ? -1 : 1);
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      className="hourglass"
      aria-label={label}
      disabled={!allowed}
      onClick={tap}
    />
  );
}
