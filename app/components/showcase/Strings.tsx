"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionEnabled } from "../../hooks/useMotionEnabled";
import { useLocale } from "../../i18n/LocaleProvider";
import { pluck } from "../../lib/pluck";

/** The six open strings, high to low, in semitones from A 440. */
const OPEN = [-5, -10, -14, -19, -24, -29];
/** Where the fingers go for each chord, in the same order. -1: not played. */
const CHORDS = {
  G: [3, 0, 0, 0, 2, 3],
  D: [2, 3, 2, 0, -1, -1],
  Em: [0, 0, 0, 2, 2, 0],
  C: [0, 1, 0, 2, 3, -1],
} as const;
type Chord = keyof typeof CHORDS;
const STRUM = 0.045;

/**
 * Six strings to strum, with the finger, the mouse or a chord. Under a finger
 * they stand upright: strumming goes sideways and up and down is still the page.
 */
export function Strings() {
  const { t } = useLocale();
  const moving = useMotionEnabled();
  const [chord, setChord] = useState<Chord>("G");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chordRef = useRef<Chord>(chord);
  const playRef = useRef<(string: number, x: number, force: number, after?: number) => void>(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const swing = OPEN.map(() => ({ size: 0, at: 0.5, from: 0 }));
    const upright = matchMedia("(pointer: coarse)").matches;
    // Along the strings, and across them.
    let width = 0;
    let height = 0;
    let raf = 0;
    let ink = "";
    let tone = "";
    const lane = (i: number) => height * (0.1 + (i * 0.8) / 5);

    const draw = (now: number) => {
      raf = 0;
      ctx.clearRect(0, 0, width, height);
      let alive = false;
      swing.forEach((s, i) => {
        const age = Math.max(0, now - s.from) / 1000;
        const size = now < s.from ? 0 : s.size * Math.exp(-age * 2.1);
        if (now < s.from || size > 0.25) alive = true;
        const y = lane(i);
        const thick = 1.6 + i * 0.75;
        // A string that sounds is a blur: its two edges, and it in between.
        const wave = Math.sin(age * (52 - i * 4)) * size;
        const peak = width * s.at;
        const line = (off: number, alpha: number, color: string) => {
          ctx.globalAlpha = alpha;
          ctx.strokeStyle = color;
          ctx.lineWidth = thick;
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.bezierCurveTo(peak * 0.6, y + off, peak * 0.75, y + off * 1.33, peak, y + off * 1.33);
          ctx.bezierCurveTo(peak + (width - peak) * 0.25, y + off * 1.33, peak + (width - peak) * 0.4, y + off, width, y);
          ctx.stroke();
        };
        const heat = Math.min(1, size / 10);
        if (size > 0.6) {
          line(size, 0.22, tone);
          line(-size, 0.22, tone);
        }
        line(wave, 1, ink);
        if (heat > 0.02) line(wave, heat, tone);
      });
      ctx.globalAlpha = 1;
      if (alive && !document.hidden) raf = requestAnimationFrame(draw);
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const look = () => {
      const style = getComputedStyle(canvas);
      ink = style.color;
      tone = style.getPropertyValue("accent-color");
      wake();
    };
    const fit = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      const { clientWidth, clientHeight } = canvas;
      [width, height] = upright ? [clientHeight, clientWidth] : [clientWidth, clientHeight];
      canvas.width = clientWidth * scale;
      canvas.height = clientHeight * scale;
      // Upright, the thickest one is on the left, as on a guitar.
      if (upright) ctx.setTransform(0, scale, -scale, 0, clientWidth * scale, 0);
      else ctx.setTransform(scale, 0, 0, scale, 0, 0);
      wake();
    };
    const size = new ResizeObserver(fit);
    size.observe(canvas);
    look();
    const theme = new MutationObserver(look);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    playRef.current = (string, x, force, after = 0) => {
      const fret = CHORDS[chordRef.current][string];
      if (fret < 0) return;
      if (force > 0) pluck(440 * 2 ** ((OPEN[string] + fret) / 12), force, after);
      if (!moving) return;
      swing[string] = { size: 7 + 9 * (force || 0.3), at: Math.max(0.08, Math.min(0.92, x)), from: performance.now() + after * 1000 };
      wake();
    };

    let was: number | null = null;
    let pressed = false;
    /** Where a pointer is: along the strings, 0 to 1, and across them. */
    const place = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      return upright ? [y / width, height - x] : [x / width, y];
    };
    const cross = (event: PointerEvent) => {
      const [x, y] = place(event);
      const before = was;
      was = y;
      if (before === null) return;
      const [a, b] = before < y ? [before, y] : [y, before];
      OPEN.forEach((_, i) => {
        // Without a press they move but make no sound: browsers ask for one.
        if (lane(i) > a && lane(i) <= b) playRef.current(i, x, pressed ? 0.9 : 0);
      });
    };
    const down = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0) return;
      pressed = true;
      canvas.setPointerCapture(event.pointerId);
      const [x, y] = place(event);
      was = y;
      const nearest = OPEN.reduce((best, _, i) => (Math.abs(lane(i) - y) < Math.abs(lane(best) - y) ? i : best), 0);
      playRef.current(nearest, x, 1);
    };
    const up = () => {
      pressed = false;
    };
    const leave = () => {
      was = null;
      pressed = false;
    };
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", cross);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", leave);
    canvas.addEventListener("pointerleave", leave);
    return () => {
      playRef.current = () => {};
      cancelAnimationFrame(raf);
      size.disconnect();
      theme.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", cross);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", leave);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, [moving]);

  const strum = (name: Chord) => {
    chordRef.current = name;
    setChord(name);
    // Down, from the thickest string to the thinnest.
    for (let i = 5, k = 0; i >= 0; i--) if (CHORDS[name][i] >= 0) playRef.current(i, 0.34, 0.8, k++ * STRUM);
  };

  return (
    <section className="case-strings">
      <div>
        <h2>{t.strings.title}</h2>
        <p>{t.strings.text}</p>
      </div>
      <canvas ref={canvasRef} aria-hidden="true" />
      <p className="chords" dir="ltr">
        {(Object.keys(CHORDS) as Chord[]).map((name) => (
          <button key={name} type="button" aria-pressed={name === chord} onClick={() => strum(name)}>
            {name}
          </button>
        ))}
      </p>
    </section>
  );
}
