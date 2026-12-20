import { applyCase } from "./name-faces";

/**
 * Measures the hero name letter by letter and draws it into a 2D canvas, so
 * the sand shader can engrave it, cast its shadow and keep the sand calm
 * around it.
 *
 * Positions come from offsetLeft/offsetTop, which ignore CSS transforms: the
 * camera, the 3D stand and the letter springs never skew the measurement.
 */

export interface GlyphBox {
  ch: string;
  x: number;
  y: number;
  w: number;
  h: number;
  /** The letter's lean (radians, about its bottom centre) and drop (px). */
  rot: number;
  dy: number;
}

export interface NameLayout {
  glyphs: GlyphBox[];
  size: number;
  family: string;
  letterSpacing: number;
  /** Resting weight: the "wght" axis if the face has one (canvas cannot
   *  set the axis), else the font weight. */
  weight: number;
  style: string;
  transform: string;
  /** Union of the letter boxes, in root coordinates. */
  bounds: { x: number; y: number; w: number; h: number };
}

/** Layout position of `el` inside `root` (root must be a positioned ancestor). */
export function offsetWithin(el: HTMLElement, root: HTMLElement) {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = el;
  while (node && node !== root) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  if (node === root) return [x, y] as const;
  // root is not in the offsetParent chain: fall back to the visual boxes.
  const a = root.getBoundingClientRect();
  const b = el.getBoundingClientRect();
  return [b.left - a.left, b.top - a.top] as const;
}

export function measureName(
  title: HTMLElement,
  root: HTMLElement,
): NameLayout | null {
  const chars = Array.from(
    title.querySelectorAll<HTMLElement>("[data-kinetic-char]"),
  );
  if (chars.length === 0) return null;
  const style = getComputedStyle(chars[0]);
  const size = parseFloat(style.fontSize) || 160;
  const letterSpacing = parseFloat(style.letterSpacing) || 0;
  const wght = /"wght"\s+([\d.]+)/.exec(style.fontVariationSettings);
  const weight = Math.max(
    100,
    Math.min(1000, wght ? parseFloat(wght[1]) : parseFloat(style.fontWeight) || 400),
  );
  const glyphs = chars.map((char) => {
    const [x, y] = offsetWithin(char, root);
    const own = getComputedStyle(char);
    const drop = own.translate.split(" ")[1];
    return {
      ch: char.textContent ?? "",
      x,
      y,
      w: char.offsetWidth,
      h: char.offsetHeight,
      rot: ((parseFloat(own.rotate) || 0) * Math.PI) / 180,
      dy: drop ? parseFloat(drop) || 0 : 0,
    };
  });
  const minX = Math.min(...glyphs.map((g) => g.x));
  const minY = Math.min(...glyphs.map((g) => g.y));
  const maxX = Math.max(...glyphs.map((g) => g.x + g.w));
  const maxY = Math.max(...glyphs.map((g) => g.y + g.h));
  return {
    glyphs,
    size,
    family: style.fontFamily,
    letterSpacing,
    weight,
    style: style.fontStyle,
    transform: style.textTransform,
    bounds: { x: minX, y: minY, w: maxX - minX, h: maxY - minY },
  };
}

/**
 * Draws the letters in white into ctx. (ox, oy) is the root-space point that maps to
 * the canvas origin; scale is canvas pixels per CSS pixel.
 */
export function drawGlyphs(
  ctx: CanvasRenderingContext2D,
  layout: NameLayout,
  ox: number,
  oy: number,
  scale: number,
) {
  const size = layout.size * scale;
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  // Canvas cannot reach the variable axes: the weight comes from the "wght"
  // axis, and each glyph is stretched to the width the page gives it, which
  // stands in for the "wdth" axis.
  ctx.font = `${layout.style} ${Math.round(layout.weight)} ${size}px ${layout.family}`;
  const metrics = ctx.measureText("Hg");
  const ascent = metrics.fontBoundingBoxAscent ?? size * 0.93;
  const descent = metrics.fontBoundingBoxDescent ?? size * 0.24;
  for (const g of layout.glyphs) {
    if (!g.ch.trim()) continue;
    const ch = applyCase(g.ch, layout.transform);
    // A negative letter-spacing trims the box after the glyph: its ink centre
    // sits half the spacing to the right of the box centre.
    const cx = (g.x - ox + (g.w - layout.letterSpacing) / 2) * scale;
    const top = (g.y - oy) * scale;
    const h = g.h * scale;
    // Half-leading: the em box is centred in the letter's line box.
    const baseline = top + (h - (ascent + descent)) / 2 + ascent;
    const natural = ctx.measureText(ch).width;
    const target = (g.w - layout.letterSpacing) * scale;
    const sx = natural > 0 ? Math.max(0.3, Math.min(3, target / natural)) : 1;
    // The letter leans about its bottom centre, like the page turns it.
    const foot = top + h + g.dy * scale;
    ctx.save();
    ctx.translate(cx, foot);
    if (g.rot) ctx.rotate(g.rot);
    ctx.scale(sx, 1);
    ctx.fillText(ch, 0, baseline - top - h);
    ctx.restore();
  }
}
