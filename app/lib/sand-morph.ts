/**
 * The hero name turns to sand and back: the letters crumble into grains,
 * the grains travel, and they settle into the same name in another face.
 * The canvas exists only while a change is under way, so between changes
 * the name is plain, crisp text and nothing runs.
 *
 * Two ways to travel:
 *
 *   wind   — erosion starts on the windward side: each letter crumbles from
 *            its left edge, a gust lifts the grains and carries them a
 *            little to the right, and they settle into the new letters,
 *            left to right, as the wind drops;
 *   pour   — the gentle ball: the grains drift together into a loose,
 *            slowly turning cloud, which then pours out, left to right,
 *            each grain spiralling into its place in the new letters;
 *   vortex — the marked ball: the grains swirl into a tight ball in the middle, the ball
 *            trembles, the sand below takes the hit, and the ball bursts:
 *            every grain flies out past its place and falls back into the
 *            new letters.
 *
 * Grains are sampled from each letter's glyph, drawn in a 2D canvas with the
 * letter's own font, size, rotation and position, so the first frame of
 * grains lies exactly over the letter it replaces (and the last frame under
 * the letter that replaces it). Positions follow closed-form paths, not a
 * physics step, so a dropped frame never changes where a grain ends up.
 *
 * Budget: at most `maxGrains` grains (a few thousand on phones), squares
 * drawn as one path per colour, two passes (shadow, grain). Device pixel
 * ratio is capped at 2.
 */

import { applyCase } from "./name-faces";

export type MorphMode = "wind" | "pour" | "vortex";

export interface GrainCloud {
  x: Float32Array;
  y: Float32Array;
  /** Index of the letter each grain belongs to. */
  letter: Uint16Array;
  n: number;
}

let sampler: CanvasRenderingContext2D | null = null;
const getSampler = () => {
  if (!sampler) {
    const canvas = document.createElement("canvas");
    sampler = canvas.getContext("2d", { willReadFrequently: true });
  }
  return sampler;
};

/** Grain spacing (CSS px) that keeps the whole name under `maxGrains`. */
export function grainStep(chars: HTMLElement[], maxGrains: number) {
  let area = 0;
  for (const char of chars) area += char.offsetWidth * char.offsetHeight;
  // About 40% of a letter box is ink; a staggered grid holds one grain per
  // 0.866 step² of it.
  return Math.max(1.6, Math.sqrt((area * 0.4) / (maxGrains * 0.866)));
}

/**
 * Samples the glyphs of `chars` as they are laid out now, on a staggered
 * grid of `step` CSS px, in coordinates relative to (ox, oy).
 */
export function sampleLetters(
  chars: HTMLElement[],
  step: number,
  ox: number,
  oy: number,
): GrainCloud {
  const ctx = getSampler();
  const xs: number[] = [];
  const ys: number[] = [];
  const ls: number[] = [];
  if (!ctx) return pack(xs, ys, ls);
  const canvas = ctx.canvas;
  chars.forEach((char, index) => {
    const text = char.textContent ?? "";
    const w = char.offsetWidth;
    const h = char.offsetHeight;
    if (!text.trim() || !w || !h) return;
    const style = getComputedStyle(char);
    const size = parseFloat(style.fontSize) || 100;
    const margin = Math.ceil(size * 0.6);
    const cw = Math.ceil(w + margin * 2);
    const ch = Math.ceil(h + margin * 2);
    if (canvas.width < cw || canvas.height < ch) {
      canvas.width = Math.max(canvas.width, cw);
      canvas.height = Math.max(canvas.height, ch);
    }
    ctx.clearRect(0, 0, cw, ch);
    ctx.font = `${style.fontStyle} ${style.fontWeight} ${size}px ${style.fontFamily}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "#000";
    const glyph = applyCase(text, style.textTransform);
    const metrics = ctx.measureText(glyph);
    const ascent = metrics.fontBoundingBoxAscent ?? size * 0.9;
    const descent = metrics.fontBoundingBoxDescent ?? size * 0.25;
    // Half-leading: the em box is centred in the letter's line box.
    const baseline = margin + (h - (ascent + descent)) / 2 + ascent;
    ctx.fillText(glyph, margin, baseline);
    const data = ctx.getImageData(0, 0, cw, ch).data;

    // The letter's box on screen. Its centre is the image of the layout
    // box's centre under the letter's transform, whatever the origin.
    const box = char.getBoundingClientRect();
    const cx = box.left + box.width / 2 - ox;
    const cy = box.top + box.height / 2 - oy;
    const angle = ((parseFloat(style.rotate) || 0) * Math.PI) / 180;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const midX = margin + w / 2;
    const midY = margin + h / 2;
    const rowStep = step * 0.866;
    let row = 0;
    for (let py = rowStep / 2; py < ch; py += rowStep, row++) {
      const shift = row % 2 ? step / 2 : 0;
      for (let px = shift + step / 4; px < cw; px += step) {
        const jx = px + (Math.random() - 0.5) * step * 0.5;
        const jy = py + (Math.random() - 0.5) * step * 0.5;
        const ix = Math.min(cw - 1, Math.max(0, Math.round(jx)));
        const iy = Math.min(ch - 1, Math.max(0, Math.round(jy)));
        if (data[(iy * cw + ix) * 4 + 3] < 110) continue;
        const lx = jx - midX;
        const ly = jy - midY;
        xs.push(cx + lx * cos - ly * sin);
        ys.push(cy + lx * sin + ly * cos);
        ls.push(index);
      }
    }
  });
  return pack(xs, ys, ls);
}

function pack(xs: number[], ys: number[], ls: number[]): GrainCloud {
  return {
    x: Float32Array.from(xs),
    y: Float32Array.from(ys),
    letter: Uint16Array.from(ls),
    n: xs.length,
  };
}

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const easeIn = (t: number) => t * t * t;
const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - 2 ** (-9 * t));

export interface MorphOptions {
  mode: MorphMode;
  /** Positioned element the canvas covers (the hero). */
  host: HTMLElement;
  chars: HTMLElement[];
  /** The letters as grains, sampled before anything moved. */
  source: GrainCloud;
  step: number;
  /** Font size of the letters, for distances that scale with the name. */
  size: number;
  colors: { ink: string; light: string; dark: string; shadow: string };
  /** Draw each grain's shadow (a second pass). Off on a software renderer. */
  shadow?: boolean;
  /** Canvas pixel ratio cap; 1 on a software renderer. */
  maxDpr?: number;
  /** Put the letters in their new face; they are all hidden when it runs. */
  swap: () => void;
  /** The letters in the new face, sampled right after swap. */
  sampleTarget: () => GrainCloud;
  hide: (char: HTMLElement) => void;
  show: (char: HTMLElement) => void;
  /** A ripple in the sand, in viewport coordinates. */
  ripple: (x: number, y: number, strength: number) => void;
  done: (target: GrainCloud) => void;
}

/** Seconds the crumbling front takes to cross the name (wind). */
const SWEEP = 0.34;
/** Seconds a letter takes to fade into grains or out of them. */
export const LETTER_FADE = 0.15;
/** Seconds a grain takes to settle into its new place. */
const SETTLE = 0.66;
const GATHER_END = 0.58;
const BURST_AT = 0.8;
const BURST = 0.78;
/** Pour: when the cloud starts to unwind, and how long a grain takes. */
const POUR_AT = 0.72;
const POUR = 0.78;

export class SandMorph {
  private o: MorphOptions;
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private raf = 0;
  private start = 0;
  private dpr = 1;
  private finished = false;
  private width = 0;
  private height = 0;
  private originX = 0;
  private originY = 0;

  // Source grains.
  private sx: Float32Array;
  private sy: Float32Array;
  private sLetter: Uint16Array;
  private detach: Float32Array;
  private r1: Float32Array;
  private r2: Float32Array;
  private r3: Float32Array;
  private used: Uint8Array;
  /** When each source letter stops being text and starts being grains. */
  private hideAt: number[];
  private hidden: boolean[];
  private swapAt: number;
  private cx = 0;
  private cy = 0;
  private spread = 1;
  /** Radius of the ball of sand (vortex). */
  private ballR = 1;

  // Target grains, once known.
  private target: GrainCloud | null = null;
  private from: Uint32Array | null = null;
  private arrive: Float32Array | null = null;
  private revealAt: number[] = [];
  private revealed: boolean[] = [];
  private endAt = Infinity;

  constructor(options: MorphOptions) {
    this.o = options;
    const { host, source, chars } = options;
    this.canvas = document.createElement("canvas");
    this.canvas.setAttribute("aria-hidden", "true");
    this.canvas.className = "sand-morph";
    const ctx = this.canvas.getContext("2d");
    if (!ctx) throw new Error("no 2d context");
    this.ctx = ctx;
    host.appendChild(this.canvas);
    this.resize();

    const n = source.n;
    this.sx = source.x;
    this.sy = source.y;
    this.sLetter = source.letter;
    this.detach = new Float32Array(n);
    this.r1 = new Float32Array(n);
    this.r2 = new Float32Array(n);
    this.r3 = new Float32Array(n);
    this.used = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
      this.r1[i] = Math.random();
      this.r2[i] = Math.random();
      this.r3[i] = Math.random();
    }
    // A shell about as big as the grains can cover once: the rim, where the
    // shell is seen edge on, reads denser than the middle, so it looks round.
    const g = Math.max(1.1, options.step * 0.92);
    this.ballR = Math.min(
      options.size * 0.8,
      Math.max(options.size * 0.35, Math.sqrt((n * g * g) / Math.PI) * 0.95),
    );

    // Letter geometry along the name, from the letters' boxes.
    const boxes = chars.map((char) => char.getBoundingClientRect());
    const live = boxes.filter((b) => b.width > 0);
    const minX = Math.min(...live.map((b) => b.left));
    const maxX = Math.max(...live.map((b) => b.right));
    const minY = Math.min(...live.map((b) => b.top));
    const maxY = Math.max(...live.map((b) => b.bottom));
    this.cx = (minX + maxX) / 2 - this.originX;
    this.cy = (minY + maxY) / 2 - this.originY;
    this.spread = Math.max(1, maxX - minX);
    const across = (b: DOMRect) => (b.left + b.width / 2 - minX) / this.spread;

    this.hideAt = boxes.map((b) => {
      if (options.mode === "wind") return across(b) * SWEEP;
      // Vortex: the outer letters let go first, the centre a beat later.
      return (1 - Math.abs(across(b) - 0.5) * 2) * 0.09;
    });
    this.hidden = boxes.map(() => false);
    const left = boxes.map((b) => b.left - this.originX);
    const width = boxes.map((b) => Math.max(1, b.width));
    for (let i = 0; i < n; i++) {
      const l = this.sLetter[i];
      const base = this.hideAt[l] + LETTER_FADE * 0.5;
      this.detach[i] =
        options.mode === "wind"
          ? base + clamp01((this.sx[i] - left[l]) / width[l]) * 0.14 + this.r1[i] * 0.07
          : base + this.r1[i] * 0.1;
    }
    this.swapAt =
      options.mode === "wind"
        ? Math.max(...this.hideAt) + LETTER_FADE + 0.05
        : Math.min(GATHER_END, Math.max(...this.hideAt) + LETTER_FADE + 0.12);

    this.start = performance.now();
    if (options.mode === "wind") {
      // The gust that erodes the name also ripples the sand, ahead of it.
      const y = this.cy + this.originY;
      for (let i = 0; i < 5; i++)
        setTimeout(
          () =>
            !this.finished &&
            options.ripple(minX + (this.spread * (i + 0.5)) / 5, y + Math.sin(i * 1.7) * options.size * 0.4, 0.26),
          i * 70,
        );
    }
    this.raf = requestAnimationFrame(this.frame);
  }

  private resize() {
    const { host } = this.o;
    const box = host.getBoundingClientRect();
    this.originX = box.left;
    this.originY = box.top;
    this.width = host.clientWidth;
    this.height = host.clientHeight;
    this.dpr = Math.min(this.o.maxDpr ?? 2, devicePixelRatio || 1);
    this.canvas.width = Math.max(1, Math.round(this.width * this.dpr));
    this.canvas.height = Math.max(1, Math.round(this.height * this.dpr));
  }

  /** Where source grain i is at time t (seconds), on its way out. */
  private outbound(i: number, t: number, out: Float32Array) {
    const { mode, size } = this.o;
    const tau = Math.max(0, t - this.detach[i]);
    const r1 = this.r1[i];
    const r2 = this.r2[i];
    if (mode === "wind") {
      // Accelerating drift downwind, a lift, and a little turbulence.
      const drift = (tau * tau) / (tau + 0.35);
      const wobble = Math.sin(tau * (5 + r2 * 6) + r1 * 6.28) * Math.min(1, tau * 3);
      out[0] = this.sx[i] + drift * size * (0.9 + r1 * 1.1) + wobble * size * 0.05;
      out[1] = this.sy[i] - drift * size * (0.3 + r2 * 0.55) + wobble * size * 0.04;
      return;
    }
    // Vortex: each grain spirals in onto its place on a spinning sphere of
    // sand, which trembles, then draws in just before it bursts.
    const span = Math.max(0.05, GATHER_END + 0.08 - this.detach[i]);
    const k = easeIn(clamp01(tau / span));
    // The gentle ball (pour) is a loose cloud that only turns; the marked
    // one (vortex) is a tight shell that trembles and draws in to burst.
    const soft = mode === "pour";
    const charge = soft ? 1 : 1 - 0.3 * clamp01((t - (BURST_AT - 0.18)) / 0.18);
    const tremble = !soft && t > GATHER_END ? 1 + Math.sin(t * 46 + r1 * 20) * 0.08 : 1;
    const depth = soft ? Math.cbrt(r2) * 1.3 : 1;
    const radius = this.ballR * charge * tremble * depth;
    const cosPhi = this.r3[i] * 2 - 1;
    const sinPhi = Math.sqrt(1 - cosPhi * cosPhi);
    const theta = r1 * 6.2832 + tau * (soft ? 1.3 : 2.6);
    const bx = sinPhi * Math.cos(theta) * radius;
    const by = cosPhi * radius * 0.94;
    const turn = k * 2.4;
    const dx = this.sx[i] - this.cx;
    const dy = this.sy[i] - this.cy;
    const cos = Math.cos(turn);
    const sin = Math.sin(turn);
    out[0] = this.cx + (dx * cos - dy * sin) * (1 - k) + bx * k + Math.sin(tau * 9 + r2 * 6) * size * 0.02 * (1 - k);
    out[1] = this.cy + (dx * sin + dy * cos) * (1 - k) + by * k;
  }

  private assign() {
    const { mode } = this.o;
    const target = this.o.sampleTarget();
    this.target = target;
    const n = this.sx.length;
    const m = target.n;
    const from = new Uint32Array(m);
    const arrive = new Float32Array(m);
    if (n === 0 || m === 0) {
      this.from = from;
      this.arrive = arrive;
      this.endAt = this.swapAt + 0.2;
      return;
    }
    if (mode === "wind") {
      // Left grains settle on the left: rank both clouds along the wind.
      const key = (x: number, y: number) => x + y * 0.2;
      const srcOrder = Array.from({ length: n }, (_, i) => i).sort(
        (a, b) => key(this.sx[a], this.sy[a]) - key(this.sx[b], this.sy[b]),
      );
      const dstOrder = Array.from({ length: m }, (_, j) => j).sort(
        (a, b) => key(target.x[a], target.y[a]) - key(target.x[b], target.y[b]),
      );
      for (let r = 0; r < m; r++) from[dstOrder[r]] = srcOrder[Math.floor((r * n) / m)];
    } else {
      for (let j = 0; j < m; j++) from[j] = Math.floor(Math.random() * n);
    }
    for (let j = 0; j < m; j++) this.used[from[j]] = 1;

    const letters = this.o.chars.length;
    const lastArrival = new Array<number>(letters).fill(0);
    let maxDist = 1;
    if (mode !== "wind")
      for (let j = 0; j < m; j++)
        maxDist = Math.max(maxDist, Math.hypot(target.x[j] - this.cx, target.y[j] - this.cy));
    for (let j = 0; j < m; j++) {
      const r = this.r1[from[j]];
      const at =
        mode === "wind"
          ? this.swapAt + clamp01((target.x[j] - (this.cx - this.spread / 2)) / this.spread) * 0.32 + r * 0.1
          : mode === "pour"
            ? POUR_AT + clamp01((target.x[j] - (this.cx - this.spread / 2)) / this.spread) * 0.45 + r * 0.08
            : BURST_AT + (Math.hypot(target.x[j] - this.cx, target.y[j] - this.cy) / maxDist) * 0.08 + r * 0.05;
      arrive[j] = at;
      const l = target.letter[j];
      lastArrival[l] = Math.max(lastArrival[l], at);
    }
    const duration = mode === "wind" ? SETTLE : mode === "pour" ? POUR : BURST;
    this.revealAt = lastArrival.map((at) => at + duration * 0.86);
    this.revealed = lastArrival.map(() => false);
    this.endAt = Math.max(...this.revealAt) + LETTER_FADE + 0.12;
    this.from = from;
    this.arrive = arrive;
  }

  /** Average time one frame took to compute and draw (ms, smoothed). */
  cost = 0;

  private frame = (now: number) => {
    if (this.finished) return;
    const began = performance.now();
    const t = (now - this.start) / 1000;
    const { chars, mode, size, colors } = this.o;

    for (let l = 0; l < chars.length; l++) {
      if (!this.hidden[l] && t >= this.hideAt[l]) {
        this.hidden[l] = true;
        this.o.hide(chars[l]);
      }
    }
    if (!this.target && t >= this.swapAt) {
      this.o.swap();
      this.assign();
    }
    if (this.target) {
      for (let l = 0; l < this.revealed.length; l++) {
        if (!this.revealed[l] && t >= this.revealAt[l]) {
          this.revealed[l] = true;
          this.o.show(chars[l]);
        }
      }
    }

    const ctx = this.ctx;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, this.width, this.height);
    const g = Math.max(1.1, this.o.step * 0.92);
    const half = g / 2;
    const p = new Float32Array(2);
    const shadowX = g * 0.45;
    const shadowY = g * 0.6;

    // Two passes, shadow first, each colour as one path.
    const palette = [colors.ink, colors.light, colors.dark];
    for (let pass = this.o.shadow === false ? 1 : 0; pass < 2; pass++) {
      for (let c = 0; c < 3; c++) {
        ctx.beginPath();
        const dx = pass === 0 ? shadowX : 0;
        const dy = pass === 0 ? shadowY : 0;
        // Source grains: drawn once their letter has become grains, until
        // they are handed to a target grain (or dissolve if none needs them).
        const n = this.sx.length;
        for (let i = c; i < n; i += 3) {
          if (!this.hidden[this.sLetter[i]]) continue;
          if (this.target && this.used[i]) continue;
          if (this.target) {
            // Spare grains blow away and thin out.
            const fade = clamp01((t - this.swapAt) / 0.4);
            if (this.r2[i] < fade) continue;
          }
          this.outbound(i, t, p);
          ctx.rect(p[0] - half + dx, p[1] - half + dy, g, g);
        }
        if (this.target && this.from && this.arrive) {
          const target = this.target;
          const m = target.n;
          for (let j = c; j < m; j += 3) {
            const l = target.letter[j];
            if (this.revealed[l]) {
              // The letter is text again: its grains sink into it.
              const fade = clamp01((t - this.revealAt[l]) / LETTER_FADE);
              if (this.r2[this.from[j]] < fade) continue;
            }
            const i = this.from[j];
            this.outbound(i, t, p);
            const tx = target.x[j];
            const ty = target.y[j];
            const at = this.arrive[j];
            if (t >= at) {
              if (mode === "wind") {
                const e = easeInOut(clamp01((t - at) / SETTLE));
                // A sideways swirl that dies out as the grain lands.
                const swirl = Math.sin(Math.PI * e) * size * 0.12 * (this.r2[i] - 0.5);
                p[0] += (tx - p[0]) * e;
                p[1] += (ty - p[1]) * e + swirl;
              } else if (mode === "pour") {
                const e = easeInOut(clamp01((t - at) / POUR));
                // Spiral in: the offset to its place turns as it shrinks.
                const ox = p[0] - tx;
                const oy = p[1] - ty;
                const turn = e * 1.6 * (this.r2[i] < 0.5 ? 1 : -1);
                const keep = 1 - e;
                p[0] = tx + (ox * Math.cos(turn) - oy * Math.sin(turn)) * keep;
                p[1] = ty + (ox * Math.sin(turn) + oy * Math.cos(turn)) * keep;
              } else {
                const e = easeOutExpo(clamp01((t - at) / BURST));
                // Out past its place, then back: the burst overshoots.
                const ox = tx - this.cx;
                const oy = ty - this.cy;
                const len = Math.max(1, Math.hypot(ox, oy));
                const kick = Math.sin(Math.PI * Math.min(1, e * 1.15)) * size * (0.22 + this.r2[i] * 0.38);
                p[0] += (tx - p[0]) * e + (ox / len) * kick;
                p[1] += (ty - p[1]) * e + (oy / len) * kick;
              }
            }
            ctx.rect(p[0] - half + dx, p[1] - half + dy, g, g);
          }
        }
        ctx.fillStyle = pass === 0 ? colors.shadow : palette[c];
        ctx.fill();
      }
    }

    const spent = performance.now() - began;
    this.cost = this.cost === 0 ? spent : this.cost * 0.85 + spent * 0.15;

    if (t >= this.endAt) {
      const target = this.target;
      this.stop();
      if (target) this.o.done(target);
      return;
    }
    this.raf = requestAnimationFrame(this.frame);
  };

  private stop() {
    this.finished = true;
    cancelAnimationFrame(this.raf);
    this.canvas.remove();
  }

  /** Abandon the change: grains gone, every letter shown, whatever face. */
  cancel() {
    if (this.finished) return;
    this.stop();
    for (const char of this.o.chars) this.o.show(char);
  }
}
