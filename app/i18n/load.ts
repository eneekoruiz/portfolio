import type { Lang } from "./config";
import type { Dictionary } from "./types";

/** One file per language, so a visit only ever carries the one it reads. */
const FILES: Record<Lang, () => Promise<{ default: Dictionary }>> = {
  es: () => import("./es"),
  en: () => import("./en"),
  eu: () => import("./eu"),
  fr: () => import("./fr"),
  it: () => import("./it"),
  de: () => import("./de"),
  pt: () => import("./pt"),
  ca: () => import("./ca"),
  gl: () => import("./gl"),
  ja: () => import("./ja"),
  zh: () => import("./zh"),
  ar: () => import("./ar"),
  ru: () => import("./ru"),
  ko: () => import("./ko"),
  hi: () => import("./hi"),
  tr: () => import("./tr"),
  nl: () => import("./nl"),
  sv: () => import("./sv"),
  pl: () => import("./pl"),
  vi: () => import("./vi"),
};

export const loadDictionary = async (lang: Lang) => (await FILES[lang]()).default;
