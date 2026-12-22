/**
 * Brand accents are chosen for the project, not for the page: a neon green or
 * an amber that glows on black nearly vanishes on the paper background. These
 * helpers keep the hue and darken (or lighten) it toward the ink only as much
 * as WCAG needs: 4.5:1 for text, 3:1 for large display type.
 */

type Rgb = [number, number, number];

function parseHex(hex: string): Rgb | null {
  const match = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex.trim());
  if (!match) return null;
  const digits =
    match[1].length === 3
      ? match[1].split("").map((d) => d + d).join("")
      : match[1];
  return [0, 2, 4].map((i) => parseInt(digits.slice(i, i + 2), 16)) as Rgb;
}

function toHex([r, g, b]: Rgb): string {
  return `#${[r, g, b]
    .map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, "0"))
    .join("")}`;
}

function luminance([r, g, b]: Rgb): number {
  const channel = (v: number) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function contrastRatio(a: string, b: string): number {
  const ca = parseHex(a);
  const cb = parseHex(b);
  if (!ca || !cb) return 1;
  const [hi, lo] = [luminance(ca), luminance(cb)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/**
 * The accent itself when it already reads on `background`; otherwise the
 * accent mixed toward `ink` in 4 % steps until it reaches `min`.
 */
export function readableAccent(
  accent: string,
  background: string,
  ink: string,
  min = 4.5,
): string {
  const from = parseHex(accent);
  const to = parseHex(ink);
  if (!from || !to || contrastRatio(accent, background) >= min) return accent;
  for (let step = 1; step <= 25; step++) {
    const t = step * 0.04;
    const mixed = toHex(from.map((v, i) => v + (to[i] - v) * t) as Rgb);
    if (contrastRatio(mixed, background) >= min) return mixed;
  }
  return ink;
}

/** Page and ink colours of the two themes (globals.css). */
export const SURFACES = {
  light: { page: "#f2efe8", ink: "#111317", code: "#fafafa" },
  dark: { page: "#0b0d10", ink: "#ece8df", code: "#0a0a0a" },
} as const;
