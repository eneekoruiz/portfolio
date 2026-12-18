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
}

export interface NameLayout {
  glyphs: GlyphBox[];
  size: number;
  family: string;
  letterSpacing: number;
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
  const glyphs = chars.map((char) => {
    const [x, y] = offsetWithin(char, root);
    return {
      ch: char.textContent ?? "",
      x,
      y,
      w: char.offsetWidth,
      h: char.offsetHeight,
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
  // The resting weight of the name (the variable axes are not reachable from
  // canvas, and wdth 100 / wght 850 is what the page shows at rest).
  ctx.font = `850 ${size}px ${layout.family}`;
  const metrics = ctx.measureText("Hg");
  const ascent = metrics.fontBoundingBoxAscent ?? size * 0.93;
  const descent = metrics.fontBoundingBoxDescent ?? size * 0.24;
  for (const g of layout.glyphs) {
    if (!g.ch.trim()) continue;
    // A negative letter-spacing trims the box after the glyph: its ink centre
    // sits half the spacing to the right of the box centre.
    const cx = (g.x - ox + (g.w - layout.letterSpacing) / 2) * scale;
    const top = (g.y - oy) * scale;
    const h = g.h * scale;
    // Half-leading: the em box is centred in the letter's line box.
    const baseline = top + (h - (ascent + descent)) / 2 + ascent;
    ctx.fillText(g.ch, cx, baseline);
  }
}
