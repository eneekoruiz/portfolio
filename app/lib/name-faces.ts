/**
 * The hero name's three faces, in the order the cycle visits them
 * (useTypeMorph). The first is the resting face: what the page loads with,
 * what the intro raises out of the sand and what the name returns to when
 * the hero scrolls away.
 *
 * The CSS in materia.css dresses the letters (`.hero-title[data-face]`);
 * these numbers only have to agree with it where they size the name.
 */
export type FaceId = "serif" | "eroded" | "mono";

export interface NameFace {
  id: FaceId;
  /** Canvas font family, loaded by the @font-face of the same name. */
  family: string;
  style: "normal" | "italic";
  weight: number;
  transform: "upper" | "none" | "lower";
  /** Letter spacing in em, as in the CSS. */
  tracking: number;
  /**
   * Largest size relative to the resting face. A face with a small x-height
   * may grow past it to read as heavy, as long as it still fits the width.
   */
  maxScale: number;
}

export const FACES: NameFace[] = [
  {
    id: "serif",
    family: '"Instrument Serif"',
    style: "italic",
    weight: 400,
    transform: "none",
    tracking: -0.01,
    maxScale: 1,
  },
  {
    id: "eroded",
    family: '"Rubik Dirt"',
    style: "normal",
    weight: 400,
    transform: "upper",
    tracking: 0.015,
    maxScale: 1,
  },
  {
    id: "mono",
    family: '"Space Mono"',
    style: "normal",
    weight: 700,
    transform: "lower",
    tracking: -0.04,
    maxScale: 1.05,
  },
];

/** Loads a face for the letters of the name (a face is fetched by its letters). */
export const loadFace = (face: NameFace) =>
  document.fonts?.load(faceFont(face, 100), "Eneko RuizENEKORUIZ").catch(() => []);

export function faceFont(face: NameFace, px: number) {
  return `${face.style} ${face.weight} ${px}px ${face.family}`;
}

export function applyCase(text: string, transform: string, lang?: string) {
  if (transform === "upper" || transform === "uppercase") return text.toLocaleUpperCase(lang);
  if (transform === "lower" || transform === "lowercase") return text.toLocaleLowerCase(lang);
  return text;
}
