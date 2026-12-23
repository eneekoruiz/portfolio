/**
 * Section titles are set in the name's own faces: the serif italic, and one
 * word that carries the weight in another face. The translations mark it with
 * braces: "mis {proyectos}", "{Tecnologías} que domino".
 */
export interface TitleWord {
  /** Its letters, or the whole word in scripts that join them. */
  units: string[];
  accent: boolean;
  /** Starts right where the last one ends (scripts written without spaces). */
  glued: boolean;
}

/** Joined scripts lose their shape when split: they move as whole words. */
const JOINED = /[\u0590-\u08ff\u0900-\u0dff]/u;

export function letterUnits(word: string): string[] {
  if (JOINED.test(word)) return [word];
  const whole = word.normalize("NFC");
  // Only accents that do not fuse with their letter need the segmenter, which
  // is slow to start.
  if (!/\p{M}/u.test(whole) || typeof Intl.Segmenter !== "function") return Array.from(whole);
  return Array.from(
    new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(whole),
    (part) => part.segment,
  );
}

export function titleWords(text: string): TitleWord[] {
  const words: TitleWord[] = [];
  let accent = false;
  let glued = false;
  for (const part of text.trim().split(/([{}]|\s+)/u)) {
    if (part === "{" || part === "}") accent = part === "{";
    else if (/^\s+$/u.test(part)) glued = false;
    else if (part) {
      words.push({ units: letterUnits(part), accent, glued: glued && words.length > 0 });
      glued = true;
    }
  }
  return words;
}

/** The title as plain text, for screen readers, menus and search engines. */
export function plainTitle(text: string): string {
  const plain = text.replace(/[{}]/g, "").trim();
  return plain.charAt(0).toLocaleUpperCase() + plain.slice(1);
}

/** Advance of the stone face's capitals, in thousandths of its size. */
const STONE: Record<string, number> = {
  A: 755, B: 734, C: 733, D: 740, E: 667, F: 646, G: 753, H: 772, I: 368, J: 702,
  K: 715, L: 626, M: 856, N: 740, O: 742, P: 705, Q: 742, R: 722, S: 697, T: 674,
  U: 746, V: 726, W: 856, X: 739, Y: 710, Z: 693,
  П: 772, Р: 705, О: 742, Е: 667, К: 753, Т: 674, Ы: 1048,
};

/**
 * How wide a word is in the stone face, in em, so the CSS can size it to the
 * screen on the first paint, before any script measures anything.
 */
export function stoneWidth(words: TitleWord[]): number {
  const letters = words.flatMap(({ units }) => units).join("").toUpperCase();
  let width = 0;
  for (const letter of letters.normalize("NFD").replace(/[\u0300-\u036f]/g, "")) {
    if (STONE[letter]) width += STONE[letter] / 1000 + 0.015;
    else if (JOINED.test(letter)) width += 0.52;
    else width += /[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/u.test(letter) ? 1.02 : 0.76;
  }
  return Math.max(1, width + Math.max(0, words.length - 1) * 0.2);
}
