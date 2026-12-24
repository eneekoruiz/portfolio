import { isOverlayOpen } from "../scroll-lock";
import { SpringValue } from "../spring";
import { buildField, readGlyphs, type LetterField } from "./field";
import { Painter, borrow, giveBack, type Holder, type Vec3 } from "./painter";
import { LIFE_S, MAX_IMPACTS, MAX_LETTERS, MAX_TRAIL, TRAIL_LIFE_S } from "./shader";

/**
 * A stretch of sand with a title standing on it: the hero, and every section
 * title. It owns the camera, the letters and the disturbances, and each frame
 * writes them to both places they live in — the canvas, where the bed and the
 * letters' walls are drawn (painter.ts), and the page, whose own text is the
 * letters' faces — so the two never drift apart.
 *
 * The plane of the page is what the camera tilts. `camera` moves that plane,
 * `eye` is where the viewer stands, and `letters` can each sink into the
 * bed. All of them are plain numbers that any tween can drive: change them
 * and call wake().
 *
 * Cost: it draws only while something moves, at 60 fps at most, at a
 * resolution that follows what the device can take, and once more at full
 * sharpness when everything comes to rest. Out of sight, under an overlay or
 * in a hidden tab it does nothing.
 */

export interface Letter {
  readonly el: HTMLElement;
  /** 0 standing at full height, 1 flush with the bed. */
  drop: number;
  /** Sand still covering its face, 0–1. */
  sand: number;
  /** How far down its walls have grown, 0–1. */
  walls: number;
  /** Under the pointer it gives a little. */
  readonly press: SpringValue;
  /** Its foot at rest, in stage px. */
  x: number;
  y: number;
}

/** A title worked out and ready to stand on the sand (see prepare()). */
export interface StagedTitle {
  readonly plane: HTMLElement;
  readonly letters: Letter[];
  /** The foot of each letter, in stage px. */
  readonly feet: (readonly [number, number])[];
  /** Where its box starts, in stage px. */
  readonly x: number;
  readonly y: number;
  /** From its first letter to its last. */
  readonly width: number;
  readonly em: number;
  /** What the type and the stage measured when it was read. */
  readonly size: string;
  readonly field: LetterField | null;
}

/** relief: letters with walls. flat: sand, but extruded text. bare: no sand. */
export type StageMode = "relief" | "flat" | "bare";

export interface StageOptions {
  /** The box every coordinate refers to. */
  stage: HTMLElement;
  /** Fills the stage; gets the canvas and tilts with the camera. */
  host: HTMLElement;
  /** Whether the visitor wants motion, read live. */
  moving: () => boolean;
  /**
   * Draws on one of the shared canvases, only while it is near the screen,
   * over whatever is behind it. Otherwise it has its own, in the page's colour.
   */
  shared?: boolean;
  /** Ripples now and then while nobody touches the sand. */
  ambient?: boolean;
}

const TRAIL_STEP_PX = 12;
const AMBIENT_MS = 14_000;
const IDLE_BEFORE_AMBIENT_MS = 5_000;
const MIN_FRAME_MS = 1000 / 60 - 1;
const MIN_SCALE = 0.45;
/** Stillness before the last frame is redrawn at full sharpness. */
const SETTLE_MS = 160;

export class SandStage implements Holder {
  /** The plane of the page: degrees, scale, and px it is pushed by. */
  readonly camera = { tilt: 0, yaw: 0, zoom: 1, x: 0, y: 0, z: 0 };
  /** The viewer: share of the stage across and down, and px away from it. */
  readonly eye = { x: 0.5, y: 0.95, z: 1300 };
  /** Point the camera turns about, as shares of the stage. */
  readonly pivot = { x: 0.5, y: 0.55 };
  /** Letters: how tall (in em), how pressed into the bed while under it. */
  readonly look = { depth: 0.2, carve: 0, gust: 0, pour: 0 };
  /** Share of the stage over which the bed melts away at each edge. */
  readonly edge = { top: 0.16, bottom: 0.2, sides: 0 };
  /** How far the camera has flown over the bed, and the title from its place. */
  readonly pan = { x: 0, y: 0 };
  readonly shift = { x: 0, y: 0 };
  /** How much the pointer moves the viewer, as shares of the stage. */
  readonly parallax = { x: 0.4, y: 0.3 };

  title: StagedTitle | null = null;
  /** A sequence is running: draw whatever the visitor's settings say. */
  playing = false;
  /**
   * Sets the camera before each frame while no sequence plays (scrolling,
   * mostly). Returns true while it has not settled.
   */
  drive: ((seconds: number) => boolean) | null = null;

  width = 0;
  height = 0;

  /** No GPU: the letters keep the page's own extrusion, the sand is small. */
  readonly software: boolean = false;

  private readonly o: StageOptions;
  private painter: Painter | null = null;
  private dead = false;

  private job = 0;
  /** What was asked to stand here, from that moment: it may still be on its way. */
  private wanted: { plane: HTMLElement; chars: HTMLElement[] } | null = null;
  private written = new WeakMap<HTMLElement, string>();
  private calm: [number, number, number, number] = [0, 0, 0, 0];

  private impacts: { x: number; y: number; at: number; k: number }[] = [];
  private trail: { x: number; y: number; at: number }[] = [];
  private readonly lookX = new SpringValue(0, 60, 16);
  private readonly lookY = new SpringValue(0, 60, 16);

  private raf = 0;
  private running = false;
  private keepUntil = 0;
  private last = 0;
  private settle = 0;
  private clock = 0;
  /** In sight, or about to be. */
  near = true;
  private lastTouch = 0;
  private scale = 1;
  private drawnScale = 0;
  private ema = MIN_FRAME_MS;
  private slow = 0;
  private fast = 0;
  private readonly undo: (() => void)[] = [];

  constructor(options: StageOptions) {
    this.o = options;
    if (options.shared) this.near = false;
    else {
      const painter = Painter.create();
      this.software = !painter || painter.software;
      this.scale = this.ceiling();
      if (painter) this.take(painter);
    }
    this.scale = this.ceiling();
    this.listen();
    this.resize();
  }

  get mode(): StageMode {
    if (!this.painter?.promising) return "bare";
    return this.software ? "flat" : "relief";
  }

  /** Settles once the sand can be drawn (false: it never will). */
  get ready(): Promise<boolean> {
    return this.painter?.ready ?? Promise.resolve(false);
  }

  /** What this device draws with, for whoever sizes other effects by it. */
  get renderer() {
    return this.software ? "software" : "gpu";
  }

  // ── The canvas ───────────────────────────────────────────────────────────

  private take(painter: Painter) {
    this.painter = painter;
    this.drawnScale = 0;
    // Invisible until it has drawn once, so no blank frame shows through.
    painter.canvas.style.transition = "none";
    painter.canvas.style.opacity = "0";
    painter.onChange = () => {
      this.showWalls();
      this.wake();
    };
    painter.dress();
    painter.load(this.title?.field ?? null);
    this.o.host.appendChild(painter.canvas);
    this.showWalls();
    this.wake();
  }

  /** The canvas went to a title that is in sight. */
  evicted() {
    this.painter = null;
    delete this.o.host.dataset.painted;
    this.showWalls();
  }

  /** Near the screen without a canvas: is there one to spare? */
  private ask() {
    if (!this.o.shared || this.painter || !this.near || this.dead) return;
    const painter = borrow(this);
    if (!painter) return;
    this.take(painter);
    if (this.title && !this.title.field) void this.refresh();
  }

  // ── The title ────────────────────────────────────────────────────────────

  get letters(): Letter[] {
    return this.title?.letters ?? [];
  }

  /**
   * Works out how `chars` would stand on the sand, without touching what is
   * on it now: where each letter is and, unless there is no sand to draw,
   * the field its walls grow from. `plane` holds them all and is what tilts.
   */
  async prepare(plane: HTMLElement, chars: HTMLElement[]): Promise<StagedTitle | null> {
    const fonts = new Map<string, string>();
    for (const char of chars) {
      const style = getComputedStyle(char);
      const font = `${style.fontStyle} ${style.fontWeight} 100px ${style.fontFamily}`;
      fonts.set(font, (fonts.get(font) ?? "") + (char.textContent ?? ""));
    }
    await Promise.all(
      Array.from(fonts, ([font, text]) => document.fonts?.load(font, text).catch(() => [])),
    );
    if (this.dead || chars.length === 0) return null;
    const used = chars.slice(0, MAX_LETTERS);
    const size = this.sizeOf(plane);
    const { glyphs, x, y, width } = readGlyphs(used, this.o.stage, plane);
    const known = new Map(this.letters.map((letter) => [letter.el, letter]));
    const letters = used.map(
      (el): Letter =>
        known.get(el) ?? {
          el,
          drop: 0,
          sand: 0,
          walls: 1,
          press: new SpringValue(0, 260, 32),
          x: 0,
          y: 0,
        },
    );
    const feet = glyphs.map((glyph) => [glyph.originX, glyph.originY] as const);
    const field =
      this.mode === "bare" ? null : await buildField(glyphs, () => !this.dead);
    if (this.dead) return null;
    return { plane, letters, feet, x, y, width, em: Math.max(...glyphs.map((g) => g.em)), size, field };
  }

  private sizeOf(plane: HTMLElement) {
    const { stage } = this.o;
    return `${getComputedStyle(plane).fontSize}/${stage.clientWidth}x${stage.clientHeight}`;
  }

  /** Puts a prepared title on the sand, in place of the one that was there. */
  use(prepared: StagedTitle) {
    if (this.title && this.title.plane !== prepared.plane) this.release();
    this.job++;
    this.wanted = { plane: prepared.plane, chars: prepared.letters.map((letter) => letter.el) };
    // The text has changed size since it was read (useNameFit): its walls
    // would stand under it like a second, smaller name. Better none until
    // they are worked out again.
    const stale = prepared.size !== this.sizeOf(prepared.plane);
    const title = stale ? { ...prepared, field: null } : prepared;
    this.title = title;
    title.feet.forEach(([x, y], i) => {
      title.letters[i].x = x;
      title.letters[i].y = y;
    });
    this.painter?.load(title.field);
    this.measureCalm();
    this.showWalls();
    this.wake();
    if (stale) void this.refresh();
  }

  /**
   * Stands `chars` on the sand. Resolves true once their walls can be drawn;
   * until then (and without a GPU) the text shows as the CSS dresses it.
   */
  async setTitle(plane: HTMLElement, chars: HTMLElement[]): Promise<boolean> {
    this.wanted = { plane, chars };
    const job = ++this.job;
    const title = await this.prepare(plane, chars);
    if (!title || job !== this.job) return false;
    this.use(title);
    return this.ready;
  }

  /**
   * Reads the title again: it changed size, place or typeface. Also the one
   * that is still being worked out, which was read before the change.
   */
  async refresh(): Promise<boolean> {
    return this.wanted ? this.setTitle(this.wanted.plane, this.wanted.chars) : false;
  }

  /** The walls no longer match the text: it is about to change. */
  dropField() {
    this.job++;
    if (!this.title) return;
    this.title = { ...this.title, field: null };
    this.showWalls();
    this.wake();
  }

  /** Lets go of the title and leaves its text as the page wrote it. */
  release() {
    this.job++;
    this.wanted = null;
    const { title } = this;
    if (!title) return;
    delete title.plane.dataset.relief;
    title.plane.style.removeProperty("transform");
    this.written.delete(title.plane);
    for (const { el } of title.letters) this.tidy(el);
    this.title = null;
  }

  /** Tells the CSS whether the letters have real walls or need its own. */
  private showWalls() {
    const { title } = this;
    if (!title) return;
    if (this.mode === "relief" && this.painter?.able && title.field) title.plane.dataset.relief = "";
    else delete title.plane.dataset.relief;
  }

  // ── The sand ─────────────────────────────────────────────────────────────

  /** A blow on the bed, in stage px. */
  impact(x: number, y: number, k: number) {
    if (!this.live()) return;
    if (this.impacts.length >= MAX_IMPACTS) this.impacts.shift();
    this.impacts.push({ x: x + this.pan.x, y: y + this.pan.y, at: this.now(), k });
    this.wake();
  }

  /** The same, where a letter stands. */
  impactUnder(letter: Letter, k: number) {
    const em = this.title?.em ?? 0;
    this.impact(letter.x + this.shift.x, letter.y + this.shift.y - em * 0.1, k);
  }

  /** A finger on the bed, in stage px: it leaves a groove that heals. */
  touch(x: number, y: number) {
    const last = this.trail[this.trail.length - 1];
    const wx = x + this.pan.x;
    const wy = y + this.pan.y;
    if (!last || Math.hypot(wx - last.x, wy - last.y) >= TRAIL_STEP_PX) {
      if (this.trail.length >= MAX_TRAIL) this.trail.shift();
      this.trail.push({ x: wx, y: wy, at: this.now() });
    }
    this.wake();
  }

  /** Draw, and keep drawing for `ms`. */
  wake(ms = 0) {
    if (this.dead) return;
    if (ms) this.keepUntil = Math.max(this.keepUntil, performance.now() + ms);
    if (!this.raf) this.raf = requestAnimationFrame(this.frame);
  }

  /** Puts the camera, the letters and the sand at rest, at once. */
  rest() {
    Object.assign(this.camera, { tilt: 0, yaw: 0, zoom: 1, x: 0, y: 0, z: 0 });
    Object.assign(this.look, { carve: 0, gust: 0, pour: 0 });
    this.shift.x = this.shift.y = 0;
    for (const letter of this.letters) {
      letter.drop = letter.sand = 0;
      letter.walls = 1;
    }
    this.wake();
  }

  destroy() {
    if (this.dead) return;
    this.release();
    this.dead = true;
    cancelAnimationFrame(this.raf);
    clearTimeout(this.settle);
    clearTimeout(this.resizeTimer);
    for (const undo of this.undo) undo();
    this.o.host.style.removeProperty("transform");
    if (this.o.shared) giveBack(this);
    else this.painter?.destroy();
    this.painter = null;
  }

  // ── Frames ───────────────────────────────────────────────────────────────

  private now() {
    return performance.now() / 1000;
  }

  private live() {
    return (
      !this.dead &&
      this.near &&
      !document.hidden &&
      (this.playing || (this.o.moving() && !isOverlayOpen()))
    );
  }

  private frame = (ts: number) => {
    this.raf = 0;
    if (this.dead || !this.near) return;
    this.ask();
    const live = this.live();
    // High refresh screens would otherwise double the work.
    if (this.running && ts - this.last < MIN_FRAME_MS) {
      if (live) this.raf = requestAnimationFrame(this.frame);
      return;
    }
    const dt = this.running ? Math.min(ts - this.last, 100) : MIN_FRAME_MS;
    if (this.running) this.adapt(dt);
    this.last = ts;
    this.clock += Math.min(dt, 50) / 1000;
    clearTimeout(this.settle);

    let moving = performance.now() < this.keepUntil;
    for (const spring of [this.lookX, this.lookY]) {
      if (!live) spring.snap(spring.target);
      else if (!spring.settled) {
        spring.step(dt / 1000);
        moving = true;
      }
    }
    for (const { press } of this.letters) {
      if (!live) press.snap(press.target);
      else if (!press.settled) {
        press.step(dt / 1000);
        moving = true;
      }
    }
    if (!this.playing && this.drive?.(live ? dt / 1000 : 2)) moving = true;
    const t = this.now();
    this.impacts = this.impacts.filter((hit) => t - hit.at < LIFE_S);
    this.trail = this.trail.filter((point) => t - point.at < TRAIL_LIFE_S);
    if (this.impacts.length || this.trail.length) moving = true;

    const eye = this.place();
    if (this.scale !== this.drawnScale) this.fit(this.scale);
    this.draw(eye);
    this.running = live && moving;
    if (this.running) this.raf = requestAnimationFrame(this.frame);
    else this.settle = window.setTimeout(this.still, SETTLE_MS);
  };

  /** Everything is at rest: one last frame, as sharp as the screen. */
  private still = () => {
    if (this.dead || this.raf || document.hidden || this.software || !this.painter) return;
    const sharp = Math.min(window.devicePixelRatio || 1, 2);
    if (sharp <= this.drawnScale + 0.05) return;
    this.fit(sharp);
    this.draw(this.place());
  };

  /** The most this device is asked to draw while things move. */
  private ceiling() {
    if (this.software) return 0.35;
    const dpr = window.devicePixelRatio || 1;
    return matchMedia("(pointer: coarse)").matches
      ? Math.min(dpr, 1.25)
      : Math.min(dpr, 1.6) * (dpr > 1 ? 0.85 : 1);
  }

  private adapt(dt: number) {
    this.ema = this.ema * 0.9 + dt * 0.1;
    if (this.ema > 26) {
      this.slow++;
      this.fast = 0;
    } else if (this.ema < 18) {
      this.fast++;
      this.slow = 0;
    }
    const floor = this.software ? 0.25 : MIN_SCALE;
    if (this.ema > 45 && this.slow > 4 && this.scale > floor) {
      // Very slow frames drop the resolution at once instead of easing down
      // over seconds of them.
      this.scale = Math.max(floor, this.scale * 0.65);
      this.slow = 0;
    } else if (this.slow > 30 && this.scale > floor) {
      this.scale = Math.max(floor, this.scale - 0.15);
      this.slow = 0;
    } else if (this.fast > 240 && this.scale < this.ceiling()) {
      this.scale = Math.min(this.ceiling(), this.scale + 0.1);
      this.fast = 0;
    }
  }

  private fit(scale: number) {
    this.drawnScale = scale;
    this.painter?.size(this.width * scale, this.height * scale);
  }

  /**
   * Writes the camera and the letters to the page, and returns where the
   * viewer is as seen from the tilted plane: x, y on it and distance off it.
   */
  private place(): Vec3 {
    const { camera, pivot, width: W, height: H, shift, title } = this;
    const tilt = (camera.tilt * Math.PI) / 180;
    const yaw = (camera.yaw * Math.PI) / 180;
    const [ct, st, cy, sy] = [Math.cos(tilt), Math.sin(tilt), Math.cos(yaw), Math.sin(yaw)];
    const s = camera.zoom;
    // Rows of the turn: about the vertical of the plane, then tipped back.
    const m = [
      [cy, -sy, 0],
      [ct * sy, ct * cy, -st],
      [st * sy, st * cy, ct],
    ];
    const ox = pivot.x * W;
    const oy = pivot.y * H;
    const ex = (this.eye.x + this.lookX.value * this.parallax.x) * W;
    const ey = (this.eye.y + this.lookY.value * this.parallax.y) * H;
    const ez = this.eye.z;
    const d = [ex - ox - camera.x, ey - oy - camera.y, ez - camera.z];
    const seen = [0, 1, 2].map(
      (i) => (m[0][i] * d[0] + m[1][i] * d[1] + m[2][i] * d[2]) / s,
    );
    const eye: Vec3 = [ox + seen[0], oy + seen[1], Math.max(1, seen[2])];

    const moved =
      camera.tilt || camera.yaw || s !== 1 || camera.x || camera.y || camera.z;
    // The matrix that puts a flat element, whose box starts at (px, py), on
    // the tilted plane as this viewer sees it.
    const matrix = (px: number, py: number, dx: number, dy: number) => {
      if (!moved) return dx || dy ? `translate(${dx.toFixed(2)}px,${dy.toFixed(2)}px)` : "";
      const bx = px + dx - ox;
      const by = py + dy - oy;
      const kx = ox + camera.x + s * (m[0][0] * bx + m[0][1] * by);
      const ky = oy + camera.y + s * (m[1][0] * bx + m[1][1] * by);
      const kz = camera.z + s * (m[2][0] * bx + m[2][1] * by);
      const w = [1 - kz / ez, (-s * m[2][0]) / ez, (-s * m[2][1]) / ez];
      const fx = ex - px;
      const fy = ey - py;
      const cells = [
        s * m[0][0] + fx * w[1], s * m[1][0] + fy * w[1], 0, w[1],
        s * m[0][1] + fx * w[2], s * m[1][1] + fy * w[2], 0, w[2],
        0, 0, 1, 0,
        fx * w[0] + kx - ex, fy * w[0] + ky - ey, 0, w[0],
      ];
      return `matrix3d(${cells.map((v) => +v.toFixed(9)).join(",")})`;
    };
    this.write(this.o.host, matrix(0, 0, 0, 0));
    if (!title) return eye;
    this.write(title.plane, matrix(title.x, title.y, shift.x, shift.y));

    // A letter whose top has sunk is further from the viewer: smaller, and
    // drawn towards the point right under them.
    const depth = this.look.depth * title.em;
    for (const letter of title.letters) {
      const { el } = letter;
      const drop = Math.max(0, Math.min(1, letter.drop + letter.press.value));
      const key = `${drop.toFixed(4)}/${letter.sand.toFixed(3)}/${eye.map((v) => v.toFixed(1))}/${depth.toFixed(1)}/${shift.x.toFixed(1)}/${shift.y.toFixed(1)}`;
      if (drop === 0 && letter.sand === 0 && !this.playing) {
        if (this.written.has(el)) this.tidy(el);
        continue;
      }
      if (this.written.get(el) === key) continue;
      this.written.set(el, key);
      const k = eye[2] / (eye[2] + drop * depth);
      const tx = (eye[0] - letter.x - shift.x) * (1 - k);
      const ty = (eye[1] - letter.y - shift.y) * (1 - k);
      el.style.transform = `translate(${tx.toFixed(2)}px,${ty.toFixed(2)}px) scale(${k.toFixed(5)})`;
      el.style.opacity = String(Math.min(1, (1 - drop) * 12).toFixed(3));
      el.style.setProperty("--sand", letter.sand.toFixed(3));
      el.style.setProperty("--name-dig", (1 - drop).toFixed(3));
    }
    return eye;
  }

  private write(el: HTMLElement, transform: string) {
    if ((this.written.get(el) ?? "") === transform) return;
    this.written.set(el, transform);
    el.style.transform = transform;
  }

  private tidy(el: HTMLElement) {
    this.written.delete(el);
    el.style.removeProperty("transform");
    el.style.removeProperty("opacity");
    el.style.removeProperty("--sand");
    el.style.removeProperty("--name-dig");
  }

  private draw(eye: Vec3) {
    const { painter, title, width: W, height: H, look, edge } = this;
    if (!painter?.able) return;
    painter.draw({
      width: W,
      height: H,
      time: this.now(),
      clock: this.clock,
      pan: this.pan,
      impacts: this.impacts,
      trail: this.trail,
      calm: this.calm,
      fade: [Math.max(1, edge.top * H), Math.max(1, edge.bottom * H), edge.sides * W],
      clear: Boolean(this.o.shared),
      gust: look.gust,
      pour: look.pour,
      carve: look.carve,
      depth: look.depth * (title?.em ?? 0),
      field: title?.field ?? null,
      shift: this.shift,
      eye,
      letters: this.letters.map(({ drop, press, sand, walls }) => ({
        drop: Math.max(0, Math.min(1, drop + press.value)),
        sand,
        walls,
      })),
    });
    const { canvas } = painter;
    if (canvas.style.opacity === "0") {
      canvas.style.transition = "opacity 400ms ease";
      canvas.style.opacity = "";
      this.o.host.dataset.painted = "";
    }
  }

  // ── The world ────────────────────────────────────────────────────────────

  private on<T extends Event>(
    target: EventTarget,
    type: string,
    handler: (event: T) => void,
    options?: AddEventListenerOptions,
  ) {
    target.addEventListener(type, handler as EventListener, options);
    this.undo.push(() => target.removeEventListener(type, handler as EventListener, options));
  }

  private listen() {
    const { stage } = this.o;
    const wake = () => this.wake();

    const resizes = new ResizeObserver(() => this.resize());
    resizes.observe(stage);
    const theme = new MutationObserver(() => {
      this.painter?.dress();
      this.wake();
    });
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    const sight = new IntersectionObserver(
      ([entry]) => {
        this.near = entry.isIntersecting;
        if (this.near) this.wake();
      },
      // The titles get their canvas a little before they come into view.
      { rootMargin: this.o.shared ? "45% 0px" : "0px" },
    );
    sight.observe(stage);
    this.undo.push(() => resizes.disconnect(), () => theme.disconnect(), () => sight.disconnect());

    // Pixel ratio changes (another screen, zooming) do not resize the box.
    let ratio: MediaQueryList | null = null;
    const onRatio = () => {
      ratio?.removeEventListener("change", onRatio);
      ratio = matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
      ratio.addEventListener("change", onRatio);
      this.scale = Math.min(this.scale, this.ceiling());
      this.drawnScale = 0;
      this.wake();
    };
    onRatio();
    this.undo.push(() => ratio?.removeEventListener("change", onRatio));

    this.on(document, "visibilitychange", wake);
    this.on(window, "portfolio-overlay-changed", wake);
    this.on<PointerEvent>(stage, "pointermove", this.onPointer, { passive: true });
    this.on<PointerEvent>(stage, "pointerdown", (event) => {
      this.onPointer(event);
      // Links and buttons send their own blow.
      if (!(event.target as Element | null)?.closest("a, button"))
        this.impactAt(event.clientX, event.clientY, 1.3);
    });
    const leave = () => {
      this.lookX.target = this.lookY.target = 0;
      for (const letter of this.letters) letter.press.target = 0;
      this.wake();
    };
    this.on(stage, "pointerleave", leave);
    this.on(stage, "pointercancel", leave);
    this.on<PointerEvent>(window, "pointerup", (event) => {
      if (event.pointerType === "touch") leave();
    });

    if (this.o.ambient && !this.software) {
      const timer = window.setInterval(() => {
        if (!this.live() || Date.now() - this.lastTouch < IDLE_BEFORE_AMBIENT_MS) return;
        this.impact(
          this.width * (0.3 + Math.random() * 0.4),
          this.height * (0.35 + Math.random() * 0.3),
          0.3,
        );
      }, AMBIENT_MS);
      this.undo.push(() => clearInterval(timer));
    }
  }

  /** A blow on the sand at a point of the window. */
  impactAt(clientX: number, clientY: number, k: number) {
    const box = this.o.stage.getBoundingClientRect();
    const x = clientX - box.left;
    const y = clientY - box.top;
    if (x < 0 || y < 0 || x > box.width || y > box.height) return;
    this.lastTouch = Date.now();
    this.impact(x, y, k);
  }

  private onPointer = (event: PointerEvent) => {
    if (!this.live() || this.playing || !this.width || !this.height) return;
    const box = this.o.stage.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    this.lastTouch = Date.now();
    const touch = event.pointerType === "touch";
    if (!touch) {
      this.lookX.target = (x / box.width) * 2 - 1;
      this.lookY.target = (y / box.height) * 2 - 1;
    }
    // Letters give under the pointer, their neighbours a little.
    const em = this.title?.em ?? 1;
    for (const letter of this.letters) {
      const dx = Math.max(0, Math.abs(x - letter.x) - em * 0.16);
      const dy = Math.max(0, Math.abs(y - letter.y + em * 0.4) - em * 0.3);
      const near = Math.exp(-(dx * dx + dy * dy) / (em * em * 0.05));
      const target = near > 0.02 ? near * 0.42 : 0;
      if (near > 0.6 && letter.press.target < 0.25) this.impactUnder(letter, 0.28);
      letter.press.target = target;
    }
    this.touch(x, y);
  };

  private resizeTimer = 0;
  private resize() {
    const { stage } = this.o;
    const first = !this.width;
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (w === this.width && h === this.height) return;
    this.width = w;
    this.height = h;
    this.drawnScale = 0;
    this.wake();
    if (first || !this.wanted) return;
    // The text has moved already: the page's own extrusion stands in until
    // the walls are worked out again.
    if (this.title) this.dropField();
    clearTimeout(this.resizeTimer);
    this.resizeTimer = window.setTimeout(() => void this.refresh(), 140);
  }

  /** Text that sits straight on the sand gets a calmer bed behind it. */
  private measureCalm() {
    const { stage } = this.o;
    const home = stage.getBoundingClientRect();
    let [l, t, r, b] = [Infinity, Infinity, -Infinity, -Infinity];
    for (const el of stage.querySelectorAll<HTMLElement>("[data-sand-calm]")) {
      const box = el.getBoundingClientRect();
      if (!box.width) continue;
      l = Math.min(l, box.left - home.left);
      t = Math.min(t, box.top - home.top);
      r = Math.max(r, box.right - home.left);
      b = Math.max(b, box.bottom - home.top);
    }
    this.calm = r > l ? [l, t, r - l, b - t] : [0, 0, 0, 0];
  }
}

// ── The hero's stage, for the pieces of the page that play on it ───────────

let hero: SandStage | null = null;
let waiting: ((stage: SandStage) => void)[] = [];

export function setHeroStage(stage: SandStage | null) {
  hero = stage;
  if (!stage) return;
  document.documentElement.dataset.renderer = stage.renderer;
  for (const resolve of waiting) resolve(stage);
  waiting = [];
}

export function getHeroStage() {
  return hero;
}

/** The hero's stage as soon as it exists. */
export function heroStage(): Promise<SandStage> {
  return hero ? Promise.resolve(hero) : new Promise((resolve) => waiting.push(resolve));
}
