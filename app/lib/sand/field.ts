import { applyCase } from "../name-faces";

/**
 * Turns a title into what the sand shader needs to stand it up: for every
 * point around it, how far the nearest outline is (a signed distance field),
 * which way that outline faces, and which letter it belongs to.
 *
 * Letters are drawn one by one in a 2D canvas, with the very font, size and
 * place the page gives them, so the walls the shader raises meet the text of
 * the page to the pixel. Each is worked out in its own small box and then
 * merged, and the job steps aside between letters: it never holds a frame.
 */

export interface Glyph {
  text: string;
  font: string;
  /** Font size, CSS px. */
  em: number;
  /** Start of the glyph on its baseline, in stage px. */
  x: number;
  y: number;
  /** Lean (radians) about the letter's resting origin, and that origin. */
  rot: number;
  originX: number;
  originY: number;
  rtl: boolean;
}

export interface LetterField {
  /** RGBA: distance (0.5 = the outline), normal x and y, letter index. */
  data: Uint8Array;
  width: number;
  height: number;
  /** x, y, w, h of the area it covers, in stage px. */
  rect: [number, number, number, number];
  /** Px on either side of the outline the distance is good for. */
  range: number;
  /** Largest type size in the title. */
  em: number;
}

const INF = 1e20;
/** Texels per em: enough for the hairlines of the serif. */
const DETAIL = 180;
/** Longest stretch of work before letting the page breathe. */
const SLICE_MS = 6;

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

/**
 * Reads the letters where the page puts them, and where `plane`, which holds
 * them, starts. Every transform in it is switched off for the reading (in the
 * same task, so nothing shows).
 */
export function readGlyphs(
  chars: HTMLElement[],
  stage: HTMLElement,
  plane: HTMLElement,
): { glyphs: Glyph[]; x: number; y: number; width: number } {
  const lean = chars.map((char) => {
    const own = getComputedStyle(char);
    return {
      rot: ((parseFloat(own.rotate) || 0) * Math.PI) / 180,
      drop: parseFloat(own.translate.split(" ")[1] ?? "") || 0,
    };
  });
  plane.dataset.measuring = "";
  const lang = plane.closest<HTMLElement>("[lang]")?.lang || undefined;
  const home = stage.getBoundingClientRect();
  const box = plane.getBoundingClientRect();
  const baselines = new Map<string, number>();
  let [left, right] = [Infinity, -Infinity];
  const glyphs = chars.map((char, i): Glyph => {
    const style = getComputedStyle(char);
    const em = parseFloat(style.fontSize) || 100;
    const font = `${style.fontStyle} ${style.fontWeight} ${em}px ${style.fontFamily}`;
    const at = char.getBoundingClientRect();
    left = Math.min(left, at.left);
    right = Math.max(right, at.right);
    // Where the browser really puts the baseline, instead of working it out
    // from font metrics that each engine rounds its own way.
    const key = `${font}/${style.lineHeight}`;
    let baseline = baselines.get(key);
    if (baseline === undefined) {
      const probe = document.createElement("span");
      probe.style.cssText = "display:inline-block;width:0;height:0;margin:0;padding:0";
      char.appendChild(probe);
      baseline = probe.getBoundingClientRect().bottom - at.top;
      probe.remove();
      baselines.set(key, baseline);
    }
    return {
      text: applyCase(char.textContent ?? "", style.textTransform, lang),
      font,
      em,
      x: at.left - home.left,
      y: at.top - home.top + baseline + lean[i].drop,
      rot: lean[i].rot,
      originX: at.left - home.left + at.width / 2,
      originY: at.bottom - home.top + lean[i].drop,
      rtl: style.direction === "rtl",
    };
  });
  delete plane.dataset.measuring;
  return {
    glyphs,
    x: box.left - home.left,
    y: box.top - home.top,
    width: Math.max(1, right - left),
  };
}

const nextTask = () =>
  new Promise<void>((resolve) => {
    const { port1, port2 } = new MessageChannel();
    port1.onmessage = () => {
      port1.close();
      resolve();
    };
    port2.postMessage(0);
  });

/** One pass of the exact squared distance transform (Felzenszwalb). */
function edt1d(
  grid: Float64Array,
  offset: number,
  stride: number,
  length: number,
  f: Float64Array,
  v: Uint16Array,
  z: Float64Array,
) {
  v[0] = 0;
  z[0] = -INF;
  z[1] = INF;
  f[0] = grid[offset];
  for (let q = 1, k = 0, s = 0; q < length; q++) {
    f[q] = grid[offset + q * stride];
    const q2 = q * q;
    do {
      const r = v[k];
      s = (f[q] - f[r] + q2 - r * r) / (q - r) / 2;
    } while (s <= z[k] && --k > -1);
    k++;
    v[k] = q;
    z[k] = s;
    z[k + 1] = INF;
  }
  for (let q = 0, k = 0; q < length; q++) {
    while (z[k + 1] < q) k++;
    const r = v[k];
    const qr = q - r;
    grid[offset + q * stride] = f[r] + qr * qr;
  }
}

function edt(grid: Float64Array, w: number, h: number, scratch: Scratch) {
  for (let x = 0; x < w; x++) edt1d(grid, x, w, h, scratch.f, scratch.v, scratch.z);
  for (let y = 0; y < h; y++) edt1d(grid, y * w, 1, w, scratch.f, scratch.v, scratch.z);
}

interface Scratch {
  f: Float64Array;
  v: Uint16Array;
  z: Float64Array;
}

/**
 * The field of `glyphs`, or null if there is nothing to draw or `alive` said
 * the result is no longer wanted.
 */
export async function buildField(
  glyphs: Glyph[],
  alive: () => boolean,
): Promise<LetterField | null> {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const inked = glyphs
    .map((glyph, index) => ({ glyph, index }))
    .filter(({ glyph }) => glyph.text.trim());
  if (!ctx || inked.length === 0) return null;

  const em = Math.max(...inked.map(({ glyph }) => glyph.em));
  const range = clamp(em * 0.1, 10, 28);
  const scale = clamp(DETAIL / em, 0.5, 1.6);
  const pad = range + 2 / scale;

  // The ink of each letter: an italic leans well out of its box.
  const boxes = inked.map(({ glyph: g }) => {
    ctx.font = g.font;
    ctx.direction = g.rtl ? "rtl" : "ltr";
    ctx.textAlign = "left";
    const m = ctx.measureText(g.text);
    const corners = [
      [g.x - m.actualBoundingBoxLeft, g.y - m.actualBoundingBoxAscent],
      [g.x + m.actualBoundingBoxRight, g.y - m.actualBoundingBoxAscent],
      [g.x - m.actualBoundingBoxLeft, g.y + m.actualBoundingBoxDescent],
      [g.x + m.actualBoundingBoxRight, g.y + m.actualBoundingBoxDescent],
    ].map(([x, y]) => {
      const dx = x - g.originX;
      const dy = y - g.originY;
      return [
        g.originX + dx * Math.cos(g.rot) - dy * Math.sin(g.rot),
        g.originY + dx * Math.sin(g.rot) + dy * Math.cos(g.rot),
      ];
    });
    const xs = corners.map((c) => c[0]);
    const ys = corners.map((c) => c[1]);
    return [
      Math.min(...xs) - pad,
      Math.min(...ys) - pad,
      Math.max(...xs) + pad,
      Math.max(...ys) + pad,
    ];
  });
  const x0 = Math.min(...boxes.map((b) => b[0]));
  const y0 = Math.min(...boxes.map((b) => b[1]));
  const width = Math.max(2, Math.ceil((Math.max(...boxes.map((b) => b[2])) - x0) * scale));
  const height = Math.max(2, Math.ceil((Math.max(...boxes.map((b) => b[3])) - y0) * scale));

  const dist = new Float32Array(width * height).fill(range);
  const owner = new Uint8Array(width * height);
  const longest = Math.max(width, height) + 1;
  const scratch: Scratch = {
    f: new Float64Array(longest),
    v: new Uint16Array(longest),
    z: new Float64Array(longest + 1),
  };

  let since = performance.now();
  const breathe = async () => {
    if (performance.now() - since < SLICE_MS) return;
    await nextTask();
    since = performance.now();
  };

  for (let i = 0; i < inked.length; i++) {
    const { glyph: g, index } = inked[i];
    const left = Math.max(0, Math.floor((boxes[i][0] - x0) * scale));
    const top = Math.max(0, Math.floor((boxes[i][1] - y0) * scale));
    const w = Math.min(width - left, Math.ceil((boxes[i][2] - boxes[i][0]) * scale) + 1);
    const h = Math.min(height - top, Math.ceil((boxes[i][3] - boxes[i][1]) * scale) + 1);
    canvas.width = w;
    canvas.height = h;
    ctx.setTransform(scale, 0, 0, scale, -left - x0 * scale, -top - y0 * scale);
    ctx.translate(g.originX, g.originY);
    ctx.rotate(g.rot);
    ctx.translate(-g.originX, -g.originY);
    ctx.font = g.font;
    ctx.direction = g.rtl ? "rtl" : "ltr";
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillText(g.text, g.x, g.y);
    const ink = ctx.getImageData(0, 0, w, h).data;
    const outer = new Float64Array(w * h);
    const inner = new Float64Array(w * h);
    for (let k = 0; k < outer.length; k++) {
      const a = ink[k * 4 + 3] / 255;
      const d = 0.5 - a;
      outer[k] = a >= 1 ? 0 : a <= 0 ? INF : d > 0 ? d * d : 0;
      inner[k] = a >= 1 ? INF : a <= 0 ? 0 : d < 0 ? d * d : 0;
    }
    edt(outer, w, h, scratch);
    edt(inner, w, h, scratch);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const k = y * w + x;
        const d = (Math.sqrt(outer[k]) - Math.sqrt(inner[k])) / scale;
        const at = (top + y) * width + left + x;
        if (d < dist[at]) {
          dist[at] = d;
          owner[at] = index;
        }
      }
    }
    await breathe();
    if (!alive()) return null;
  }

  const data = new Uint8Array(width * height * 4);
  for (let y = 0; y < height; y++) {
    const up = Math.max(0, y - 1) * width;
    const mid = y * width;
    const down = Math.min(height - 1, y + 1) * width;
    for (let x = 0; x < width; x++) {
      const l = Math.max(0, x - 1);
      const r = Math.min(width - 1, x + 1);
      // Sobel: smooth enough to light a wall with.
      const gx =
        dist[up + r] + 2 * dist[mid + r] + dist[down + r] -
        (dist[up + l] + 2 * dist[mid + l] + dist[down + l]);
      const gy =
        dist[down + l] + 2 * dist[down + x] + dist[down + r] -
        (dist[up + l] + 2 * dist[up + x] + dist[up + r]);
      const len = Math.hypot(gx, gy) || 1;
      const o = (mid + x) * 4;
      data[o] = clamp(Math.round((dist[mid + x] / (2 * range) + 0.5) * 255), 0, 255);
      data[o + 1] = Math.round((gx / len / 2 + 0.5) * 255);
      data[o + 2] = Math.round((gy / len / 2 + 0.5) * 255);
      data[o + 3] = owner[mid + x];
    }
    if (y % 64 === 63) {
      await breathe();
      if (!alive()) return null;
    }
  }
  return {
    data,
    width,
    height,
    rect: [x0, y0, width / scale, height / scale],
    range,
    em,
  };
}
