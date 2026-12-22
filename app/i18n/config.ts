/** The languages of the site, each by its own name. */
export const LANG_LABELS = {
  es: "Español",
  en: "English",
  eu: "Euskara",
  fr: "Français",
  it: "Italiano",
  de: "Deutsch",
  pt: "Português",
  ca: "Català",
  gl: "Galego",
  ja: "日本語",
  zh: "中文",
  ar: "العربية",
  ru: "Русский",
  ko: "한국어",
  hi: "हिन्दी",
  tr: "Türkçe",
  nl: "Nederlands",
  sv: "Svenska",
  pl: "Polski",
  vi: "Tiếng Việt",
} as const;

export type Lang = keyof typeof LANG_LABELS;
export const LANGS = Object.keys(LANG_LABELS) as Lang[];

/** Where the visitor's choice is kept: a cookie for the server, localStorage for other tabs. */
export const LANG_KEY = "portfolio_lang";

export const isLang = (value: unknown): value is Lang =>
  typeof value === "string" && Object.hasOwn(LANG_LABELS, value);

export const dirOf = (lang: Lang) => (lang === "ar" ? "rtl" : "ltr");
