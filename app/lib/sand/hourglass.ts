/**
 * The sand inside an hourglass, worked out rather than animated: how much
 * there is in each bulb, how steep it lies and how fast it runs through the
 * neck, whatever way the glass is held.
 *
 * Lengths are in half heights of the glass, whose axis is y in its own frame:
 * the top bulb goes from the neck (0) to 1, the bottom one to -1. Grains are
 * not followed one by one. Each bulb keeps the volume it holds and the slope
 * of its surface, and the level follows from both (see level()), so not a
 * grain is lost however it is shaken.
 */

export type Vec3 = [number, number, number];

/** The glass. The shader draws the same shape: keep both in step. */
export const SHAPE = { neck: 0.062, wide: 0.47, shoulder: 0.68, wall: 0.026, base: 0.07, round: 0.16 };

/** Sand holds a slope up to this one. */
const REPOSE = 0.56;
const STEEP = Math.tan(REPOSE);
/** Share of a bulb the sand takes, and seconds it needs to run out. */
const FILL = 0.6;
const RUN_S = 15;
const GRAVITY = 7;

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = (a: Vec3): Vec3 => {
  const l = Math.hypot(...a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
const smooth = (a: number, b: number, v: number) => {
  const k = clamp((v - a) / (b - a));
  return k * k * (3 - 2 * k);
};
/** The curve from the neck to the shoulder. */
const swell = (k: number) => k * k * k * (k * (k * 6 - 15) + 10);

/** Radius of the inside at a height over the neck. */
const inside = (y: number) => {
  const { neck, wide, shoulder, wall, base, round } = SHAPE;
  const r = neck + (wide - neck) * swell(clamp(y / shoulder)) - wall;
  // The rounded corner with the base.
  const c = clamp((y - (1 - base - round * 0.6)) / (round * 0.6));
  return r * Math.sqrt(1 - c * c * 0.7);
};

/** Points spread evenly through a bulb, to weigh the sand with. */
const POINTS = (() => {
  const points: { p: Vec3; r: number }[] = [];
  const top = 1 - SHAPE.base;
  for (let i = 1; points.length < 1300; i++) {
    // The R3 sequence covers the box without clumps or gaps.
    const [a, b, c] = [0.8191725134, 0.6710436067, 0.5497004779].map((k) => (0.5 + i * k) % 1);
    const y = a * top;
    const r = Math.sqrt(b) * SHAPE.wide;
    if (r < inside(y)) points.push({ p: [r * Math.cos(c * 6.2832), y, r * Math.sin(c * 6.2832)], r });
  }
  return points;
})();

export interface Bulb {
  /** Share of all the sand. */
  sand: number;
  /** Which way is up for the sand that lies in it, in the frame of the glass. */
  up: Vec3;
  /** How steep the heap under the stream is. */
  heap: number;
  /** Radius of the crater over the neck. */
  crater: number;
  /** Height of the surface, along `up`. */
  level: number;
}

const bulb = (sand: number, y: 1 | -1): Bulb => ({ sand, up: [0, y, 0], heap: 0, crater: 0, level: -9 });

export class Hourglass {
  /** How far it has turned, and how much it comes towards the viewer as it does. */
  angle = 0;
  lean = 0.62;
  speed = 0;
  /** The end at y = 1, and the one at y = -1. */
  readonly bulbs: [Bulb, Bulb] = [bulb(0, 1), bulb(1, 1)];
  /** The falling thread: where it ends and where it starts, down from the neck. */
  thread = { from: 0, to: 0, speedFrom: 0, speedTo: 0 };
  /** From the world to the frame of the glass, by columns (as WebGL wants it). */
  readonly turn = new Float32Array(9);
  running = false;

  private rest = 0;
  private held: number | null = null;

  constructor() {
    this.orient();
    this.weigh();
  }

  /** Share of the sand that has come down. */
  get done() {
    return this.bulbs[this.low].sand;
  }

  /** Which way is up in the frame of the glass. */
  get up(): Vec3 {
    const { turn } = this;
    return [turn[3], turn[4], turn[5]];
  }

  get low() {
    return this.up[1] > 0 ? 1 : 0;
  }

  /** How far under the neck the thread meets the sand, or the glass. */
  get land() {
    const { up } = this;
    const { up: lies, level, heap, sand } = this.bulbs[this.low];
    const floor = (1 - SHAPE.base) / Math.max(0.3, Math.abs(up[1]));
    if (sand <= 0) return floor;
    const slope = dot(up, lies) - heap * Math.sqrt(Math.max(0, 1 - up[1] * up[1]));
    return clamp(-level / Math.max(0.2, slope), 0, floor);
  }

  /** Turns it over, one more half turn however it is standing. */
  flip(way: 1 | -1 = 1) {
    this.held = null;
    this.rest += Math.PI * way;
  }

  /** Someone has it in their hand: it follows. */
  hold(angle: number) {
    this.held = angle;
  }

  /** It is let go, and falls to the side it was leaning (or was thrown) to. */
  release() {
    if (this.held === null) return;
    this.held = null;
    this.rest = Math.round((this.angle + this.speed * 0.18) / Math.PI) * Math.PI;
  }

  /** Leaves it as if it had been standing there: `done` of the sand below. */
  settle(done: number) {
    this.angle = this.rest = 0;
    this.speed = 0;
    this.orient();
    this.bulbs[0] = { ...bulb(1 - done, 1), crater: done < 1 ? 0.12 + done * 0.5 : 0 };
    this.bulbs[1] = { ...bulb(done, 1), heap: STEEP };
    this.thread = { from: 0, to: done < 1 ? 3 : 0, speedFrom: 0, speedTo: 0 };
    this.weigh();
  }

  /** Moves the world on. Returns true while anything is still moving. */
  step(seconds: number): boolean {
    let moving = false;
    // Small steps: a long frame must not make it jump.
    for (let left = Math.min(seconds, 0.1); left > 0; left -= 1 / 120)
      moving = this.advance(Math.min(left, 1 / 120)) || moving;
    this.weigh();
    return moving;
  }

  private advance(dt: number): boolean {
    const held = this.held !== null;
    const target = this.held ?? this.rest;
    const [stiff, damp] = held ? [260, 30] : [30, 8.2];
    this.speed += ((target - this.angle) * stiff - this.speed * damp) * dt;
    this.angle += this.speed * dt;
    this.lean += ((held ? 0 : 0.62) - this.lean) * Math.min(1, dt * (held ? 12 : 3));
    let turning = held || Math.abs(this.speed) > 0.002 || Math.abs(target - this.angle) > 0.001;
    if (!turning) {
      this.angle = this.rest;
      this.speed = 0;
    }
    this.orient();

    const { up, low } = this;
    // Sand that lies too steep slides until it does not.
    for (const b of this.bulbs) {
      const angle = Math.acos(clamp(dot(b.up, up), -1, 1));
      const excess = angle - REPOSE;
      if (excess <= 0) continue;
      turning = true;
      const k = (excess * (1 - Math.exp(-dt / 0.06))) / Math.max(angle, 1e-4);
      // Straight up from upside down has no way to go: give it one.
      const nudge: Vec3 = angle > 3.1 ? [0.02, 0, 0.01] : [0, 0, 0];
      b.up = unit([0, 1, 2].map((i) => b.up[i] * (1 - k) + up[i] * k + nudge[i]) as Vec3);
      const calm = Math.exp(-dt * excess * 26);
      b.heap *= calm;
      b.crater *= calm;
    }

    // And it runs through the neck of whichever end is up.
    const upper = this.bulbs[1 - low];
    const lower = this.bulbs[low];
    const open = smooth(0.55, 0.95, Math.abs(up[1]));
    const fall = Math.min(upper.sand, (open * dt) / RUN_S);
    this.running = fall > 0;
    if (this.running) {
      upper.sand -= fall;
      if (upper.sand < 1e-4) {
        lower.sand += upper.sand;
        upper.sand = 0;
      }
      lower.sand += fall;
      upper.crater = Math.min(0.62, upper.crater + dt * 0.085 * open);
      lower.heap += (STEEP - lower.heap) * Math.min(1, dt * 3.2);
      // The stream evens out the slope the turn left; a small heap, at once.
      for (const b of this.bulbs) {
        const k = dt * (b === lower ? 0.5 + 6 * (1 - smooth(0.02, 0.3, b.sand)) : 0.5);
        b.up = unit([0, 1, 2].map((i) => b.up[i] + (up[i] - b.up[i]) * k) as Vec3);
      }
    }

    // The thread: its head falls when it starts, its tail when it stops.
    const { thread } = this;
    if (this.running) {
      if (thread.from > 0) this.thread = { from: 0, to: 0, speedFrom: 0, speedTo: 0 };
      else if (thread.to < 3) {
        thread.speedTo += GRAVITY * dt;
        thread.to += thread.speedTo * dt;
      }
    } else if (thread.to > thread.from) {
      thread.speedFrom += GRAVITY * dt;
      thread.from += thread.speedFrom * dt;
      if (thread.from > 1.1) this.thread = { from: 0, to: 0, speedFrom: 0, speedTo: 0 };
      turning = true;
    }
    return turning || this.running;
  }

  /** Writes the rotation: about a level axis, half across and half towards us. */
  private orient() {
    const [c, s] = [Math.cos(this.angle), Math.sin(this.angle)];
    const [x, z] = [Math.sin(this.lean), -Math.cos(this.lean)];
    const k = 1 - c;
    // World to glass is the turn undone: the transpose, so rows go as columns.
    this.turn.set([
      c + x * x * k, -z * s, x * z * k,
      z * s, c, -x * s,
      x * z * k, x * s, c + z * z * k,
    ]);
  }

  private weigh() {
    this.bulbs.forEach((b, i) => {
      b.level = this.level(b, i === 0 ? 1 : -1);
    });
  }

  /** The height that leaves the volume of the bulb under its surface. */
  private level(b: Bulb, side: 1 | -1): number {
    if (b.sand <= 0) return -9;
    const want = b.sand * FILL * POINTS.length;
    const { up, heap, crater } = b;
    for (let i = 0; i < POINTS.length; i++) {
      const { p, r } = POINTS[i];
      heights[i] = p[0] * up[0] + p[1] * side * up[1] + p[2] * up[2] + heap * r + STEEP * Math.max(0, crater - r);
    }
    let [low, high] = [-1.6, 1.6];
    for (let k = 0; k < 16; k++) {
      const mid = (low + high) / 2;
      let under = 0;
      for (let i = 0; i < POINTS.length; i++) under += clamp((mid - heights[i]) * 40 + 0.5);
      if (under < want) low = mid;
      else high = mid;
    }
    return (low + high) / 2;
  }
}

const heights = new Float32Array(POINTS.length);
export { STEEP };
