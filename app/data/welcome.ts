import type { Lang } from "../types";

/**
 * What the opening says before the name, in two beats: "Bienvenido", "soy",
 * and then the name itself, so the three read as one sentence.
 */
export const WELCOME: Record<Lang, readonly [welcome: string, iam: string]> = {
  es: ["Bienvenido", "soy"],
  en: ["Welcome", "I’m"],
  eu: ["Ongi etorri", "ni"],
  fr: ["Bienvenue", "je suis"],
  it: ["Benvenuto", "sono"],
  de: ["Willkommen", "ich bin"],
  pt: ["Bem-vindo", "sou o"],
  ca: ["Benvingut", "soc"],
  gl: ["Benvido", "son"],
  ja: ["ようこそ", "私は"],
  zh: ["欢迎", "我是"],
  ar: ["مرحباً", "أنا"],
  ru: ["Добро пожаловать", "я"],
  ko: ["환영합니다", "저는"],
  hi: ["स्वागत है", "मैं हूँ"],
  tr: ["Hoş geldiniz", "ben"],
  nl: ["Welkom", "ik ben"],
  sv: ["Välkommen", "jag är"],
  pl: ["Witaj", "jestem"],
  vi: ["Chào mừng", "tôi là"],
};
