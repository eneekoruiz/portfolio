import type { LetterField } from "./field";
import {
  MAX_IMPACTS,
  MAX_LETTERS,
  MAX_TRAIL,
  VERTEX,
  fragment,
} from "./shader";

/**
 * A canvas that knows how to draw sand and the letters standing on it. There
 * are only a few: the hero has one, and the section titles share the rest,
 * lent to whichever is in sight (borrow()). A browser allows a page about a
 * dozen WebGL contexts, and each costs memory; a title nobody sees needs none.
 */

export type Vec3 = readonly [number, number, number];

const UNIFORMS = [
  "uRes", "uDpr", "uTime", "uTick", "uClock", "uPan", "uImpacts", "uImpactN",
  "uTrail", "uTrailN", "uBase", "uLit", "uShade", "uStrength", "uGrain",
  "uCalm", "uFade", "uGust", "uField", "uRect", "uRange", "uEm", "uCarve",
  "uH", "uShadowTint", "uLetters", "uMoving", "uEye", "uPour", "uStone",
  "uStoneDark", "uCap", "uCapSand",
] as const;
type Uniforms = Record<(typeof UNIFORMS)[number], WebGLUniformLocation | null>;

interface Program {
  program: WebGLProgram;
  shaders: WebGLShader[];
  buffer: WebGLBuffer | null;
  field: WebGLTexture | null;
  u: Uniforms;
}

interface ParallelCompile {
  readonly COMPLETION_STATUS_KHR: number;
}

/** Everything one frame needs to know. Lengths in CSS px of the stage. */
export interface Scene {
  width: number;
  height: number;
  time: number;
  /** The wind: only runs while frames are drawn. */
  clock: number;
  pan: { x: number; y: number };
  impacts: readonly { x: number; y: number; at: number; k: number }[];
  trail: readonly { x: number; y: number; at: number }[];
  calm: readonly [number, number, number, number];
  /** Px over which the bed melts away: top, bottom, sides. */
  fade: Vec3;
  /** It melts into whatever is behind, not into the page's colour. */
  clear: boolean;
  gust: number;
  pour: number;
  carve: number;
  /** Height of the letters, px. */
  depth: number;
  field: LetterField | null;
  shift: { x: number; y: number };
  eye: Vec3;
  letters: readonly { drop: number; sand: number; walls: number }[];
}

function readColor(name: string, fallback: Vec3): Vec3 {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const match = /^#([\da-f]{3}|[\da-f]{6})$/i.exec(value);
  if (!match) return fallback;
  return hex(`#${match[1].length === 3 ? match[1].replace(/./g, "$&$&") : match[1]}`);
}
const mix = (a: Vec3, b: Vec3, amountA: number): Vec3 =>
  [0, 1, 2].map((i) => a[i] * amountA + b[i] * (1 - amountA)) as unknown as Vec3;
const hex = (value: string): Vec3 =>
  [1, 3, 5].map((i) => parseInt(value.slice(i, i + 2), 16) / 255) as unknown as Vec3;

export class Painter {
  readonly canvas: HTMLCanvasElement;
  /** No GPU (old machines, VMs, the PageSpeed lab): the CPU pays per pixel. */
  readonly software: boolean;
  /** Settles once it can draw (false: it never will). */
  readonly ready: Promise<boolean>;
  /** Whoever has it now hears about losing and recovering the GPU. */
  onChange: () => void = () => {};

  private readonly gl: WebGL2RenderingContext;
  private program: Program | null = null;
  private field: LetterField | null = null;
  private slots = new Map<string, WebGLUniformLocation | null>();
  private readonly letterData = new Float32Array(MAX_LETTERS * 3);
  private markReady: (ok: boolean) => void = () => {};
  private broken = false;
  private dead = false;

  static create(): Painter | null {
    const canvas = document.createElement("canvas");
    canvas.className = "sand-canvas";
    canvas.setAttribute("aria-hidden", "true");
    const gl = canvas.getContext("webgl2", {
      antialias: false,
      alpha: true,
      premultipliedAlpha: true,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
      powerPreference: "low-power",
    });
    return gl ? new Painter(canvas, gl) : null;
  }

  private constructor(canvas: HTMLCanvasElement, gl: WebGL2RenderingContext) {
    this.canvas = canvas;
    this.gl = gl;
    this.ready = new Promise((resolve) => (this.markReady = resolve));
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    this.software = /swiftshader|llvmpipe|software|softpipe|basic render/i.test(
      String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER) ?? ""),
    );
    canvas.addEventListener("webglcontextlost", this.onLost);
    canvas.addEventListener("webglcontextrestored", this.onRestored);
    this.compile();
  }

  /** It can draw right now. */
  get able() {
    return Boolean(this.program) && !this.broken && !this.dead;
  }

  /** It can draw, or will in a moment. */
  get promising() {
    return !this.broken && !this.dead;
  }

  size(width: number, height: number) {
    this.canvas.width = Math.max(1, Math.round(width));
    this.canvas.height = Math.max(1, Math.round(height));
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
  }

  /** The outline of the letters to raise. */
  load(field: LetterField | null) {
    this.field = field;
    const { gl, program } = this;
    if (!program || !field) return;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, program.field);
    gl.texImage2D(
      gl.TEXTURE_2D, 0, gl.RGBA, field.width, field.height, 0,
      gl.RGBA, gl.UNSIGNED_BYTE, field.data,
    );
  }

  /** The colours of the theme. */
  dress() {
    const { gl, program } = this;
    if (!program) return;
    const { u } = program;
    const dark = document.documentElement.classList.contains("dark");
    const page = readColor("--page", dark ? hex("#0b0d10") : hex("#f2efe8"));
    const set = (at: WebGLUniformLocation | null, color: Vec3) => gl.uniform3f(at, ...color);
    set(u.uBase, page);
    set(u.uLit, dark ? [0.74, 0.82, 1] : [0.95, 0.9, 0.78]);
    set(u.uShade, dark ? [0.42, 0.44, 0.5] : [0.8, 0.74, 0.55]);
    gl.uniform1f(u.uStrength, dark ? 0.11 : 0.125);
    gl.uniform1f(u.uGrain, dark ? 0.045 : 0.07);
    set(u.uShadowTint, dark ? [0.25, 0.28, 0.34] : [0.72, 0.72, 0.77]);
    set(u.uStone, dark ? [0.5, 0.55, 0.66] : [0.86, 0.8, 0.69]);
    set(u.uStoneDark, dark ? [0.075, 0.085, 0.115] : [0.33, 0.3, 0.285]);
    set(u.uCap, readColor("--ink", dark ? hex("#ece8df") : hex("#111317")));
    // As --sand-tint in the CSS: the sand on a face that is still rising.
    set(u.uCapSand, dark ? mix(page, hex("#b4b8c4"), 0.22) : mix(page, hex("#a8936a"), 0.62));
  }

  draw(scene: Scene) {
    const { gl, program } = this;
    if (!program || !this.able) return;
    const { u } = program;
    const { width: W, height: H, pan, shift, field, eye, time } = scene;
    gl.uniform2f(u.uRes, W, H);
    gl.uniform1f(u.uDpr, this.canvas.width / W);
    gl.uniform1f(u.uTime, time);
    gl.uniform1f(u.uTick, time % 60);
    gl.uniform1f(u.uClock, scene.clock);
    gl.uniform2f(u.uPan, pan.x, pan.y);
    scene.impacts.slice(0, MAX_IMPACTS).forEach((hit, i) =>
      gl.uniform4f(this.slot("uImpacts", i), hit.x - pan.x, hit.y - pan.y, hit.at, hit.k),
    );
    gl.uniform1i(u.uImpactN, Math.min(scene.impacts.length, MAX_IMPACTS));
    scene.trail.slice(0, MAX_TRAIL).forEach((point, i) =>
      gl.uniform3f(this.slot("uTrail", i), point.x - pan.x, point.y - pan.y, point.at),
    );
    gl.uniform1i(u.uTrailN, Math.min(scene.trail.length, MAX_TRAIL));
    gl.uniform4f(u.uCalm, ...scene.calm);
    gl.uniform4f(u.uFade, ...scene.fade, scene.clear ? 1 : 0);
    gl.uniform1f(u.uGust, scene.gust);
    if (field) {
      const [x, y, w, h] = field.rect;
      gl.uniform4f(u.uRect, x + shift.x, y + shift.y, w, h);
    } else gl.uniform4f(u.uRect, 0, 0, 0, 0);
    gl.uniform1f(u.uRange, field?.range ?? 1);
    gl.uniform1f(u.uEm, field?.em ?? 100);
    gl.uniform1f(u.uCarve, field ? scene.carve : 0);
    gl.uniform1f(u.uH, scene.depth);
    gl.uniform3f(u.uEye, ...eye);
    gl.uniform1f(u.uPour, scene.pour);
    let busy = false;
    scene.letters.forEach(({ drop, sand, walls }, i) => {
      this.letterData.set([drop, sand, walls], i * 3);
      if (drop || sand || walls !== 1) busy = true;
    });
    gl.uniform3fv(u.uLetters, this.letterData);
    gl.uniform1f(u.uMoving, busy ? 1 : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  destroy() {
    if (this.dead) return;
    this.dead = true;
    this.markReady(false);
    const { canvas, gl, program } = this;
    canvas.removeEventListener("webglcontextlost", this.onLost);
    canvas.removeEventListener("webglcontextrestored", this.onRestored);
    this.program = null;
    if (program && !gl.isContextLost()) {
      gl.deleteBuffer(program.buffer);
      gl.deleteTexture(program.field);
      for (const shader of program.shaders) {
        gl.detachShader(program.program, shader);
        gl.deleteShader(shader);
      }
      gl.deleteProgram(program.program);
    }
    // Hand the GPU memory back now instead of waiting for garbage collection.
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    canvas.width = canvas.height = 1;
    canvas.remove();
  }

  private slot(name: string, i: number) {
    const key = `${name}[${i}]`;
    let at = this.slots.get(key);
    if (at === undefined && this.program) {
      at = this.gl.getUniformLocation(this.program.program, key);
      this.slots.set(key, at);
    }
    return at ?? null;
  }

  /**
   * Compiling is the most expensive thing the page does on load. Browsers
   * that can do it in the background are asked to, and polled; the others do
   * it in the first idle moment.
   */
  private compile() {
    const { gl } = this;
    const parallel = gl.getExtension("KHR_parallel_shader_compile") as ParallelCompile | null;
    const start = () => {
      if (this.dead || gl.isContextLost()) return;
      const program = gl.createProgram();
      const make = (type: number, source: string) => {
        const shader = gl.createShader(type)!;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
        return shader;
      };
      const shaders = [
        make(gl.VERTEX_SHADER, VERTEX),
        make(gl.FRAGMENT_SHADER, fragment(!this.software)),
      ];
      gl.linkProgram(program);
      const check = () => {
        if (this.dead || gl.isContextLost()) return;
        if (parallel && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR))
          window.setTimeout(check, 30);
        else this.link(program, shaders);
      };
      if (parallel) window.setTimeout(check, 30);
      else check();
    };
    if (parallel) start();
    else if (typeof window.requestIdleCallback === "function")
      window.requestIdleCallback(start, { timeout: 700 });
    else setTimeout(start, 100);
  }

  private link(program: WebGLProgram, shaders: WebGLShader[]) {
    const { gl } = this;
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error(
        "Sand:",
        gl.getProgramInfoLog(program),
        ...shaders.map((shader) => gl.getShaderInfoLog(shader)),
      );
      this.broken = true;
      this.markReady(false);
      this.onChange();
      return;
    }
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    // One oversized triangle covers the canvas without a diagonal seam.
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const u = {} as Uniforms;
    for (const name of UNIFORMS) u[name] = gl.getUniformLocation(program, name);
    const field = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, field);
    for (const [key, value] of [
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    ])
      gl.texParameteri(gl.TEXTURE_2D, key, value);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    gl.uniform1i(u.uField, 0);
    this.slots.clear();
    this.program = { program, shaders, buffer, field, u };
    this.dress();
    this.load(this.field);
    this.markReady(true);
    this.onChange();
  }

  private onLost = (event: Event) => {
    event.preventDefault(); // allows the browser to restore the context
    this.program = null;
    this.onChange();
  };

  private onRestored = () => {
    this.compile();
  };
}

// ── The titles' canvases ───────────────────────────────────────────────────

/** Titles on screen at once, at most, that get walls. Two on the whole page
    use it (the projects and the contact), far from each other. */
const POOL = 1;
const pool: { painter: Painter; holder: Holder | null }[] = [];
let hopeless = false;

export interface Holder {
  /** Whether it is in sight: a canvas is only taken from who is not. */
  readonly near: boolean;
  /** Its canvas goes to someone else. */
  evicted: () => void;
}

/** A canvas for `holder`, or null if there is none to spare (or no GPU). */
export function borrow(holder: Holder): Painter | null {
  if (hopeless) return null;
  const mine = pool.find((slot) => slot.holder === holder);
  if (mine) return mine.painter;
  let slot = pool.find((it) => !it.holder);
  if (!slot && pool.length < POOL) {
    const painter = Painter.create();
    // Without a GPU the titles keep the page's own extrusion: a CPU has
    // better things to do while the visitor scrolls.
    if (!painter || painter.software) {
      painter?.destroy();
      hopeless = true;
      return null;
    }
    slot = { painter, holder: null };
    pool.push(slot);
  }
  slot ??= pool.find((it) => !it.holder?.near);
  if (!slot) return null;
  slot.holder?.evicted();
  slot.holder = holder;
  return slot.painter;
}

export function giveBack(holder: Holder) {
  for (const slot of pool) if (slot.holder === holder) slot.holder = null;
}
