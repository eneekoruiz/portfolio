/**
 * Every language says everything: the same keys as Spanish, the same number
 * of items in each list, nothing empty and nothing left untranslated.
 */
import { LANGS, type Lang } from "../app/i18n/config";
import { loadDictionary } from "../app/i18n/load";

/** The script each of these is written in. */
const SCRIPTS: Partial<Record<Lang, RegExp>> = {
  ja: /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u,
  zh: /\p{Script=Han}/u,
  ko: /\p{Script=Hangul}/u,
  ar: /\p{Script=Arabic}/u,
  ru: /\p{Script=Cyrillic}/u,
  hi: /\p{Script=Devanagari}/u,
};

/** Its texts, one by one, each with the path that leads to it. */
function* texts(value: unknown, path = ""): Generator<[string, string]> {
  if (typeof value === "string") yield [path, value];
  else if (value && typeof value === "object")
    for (const [key, item] of Object.entries(value)) yield* texts(item, path ? `${path}.${key}` : key);
}

const read = async (lang: Lang) => new Map(texts(await loadDictionary(lang)));
const [spanish, english] = [await read("es"), await read("en")];
const problems: string[] = [];

for (const lang of LANGS) {
  const own = lang === "es" ? spanish : await read(lang);
  const say = (path: string, problem: string) => problems.push(`${lang} ${path}: ${problem}`);
  for (const path of own.keys()) if (!spanish.has(path)) say(path, "not in Spanish");
  for (const [path, original] of spanish) {
    const text = own.get(path);
    if (!text?.trim()) {
      say(path, "missing");
      continue;
    }
    if (/[{}]/.test(text) && !/^[^{}]*\{[^{}]+\}[^{}]*$/.test(text)) say(path, `odd braces in “${text}”`);
    if (original.includes("{") !== text.includes("{")) say(path, "the strong word of the title is not marked");
    const script = SCRIPTS[lang];
    const long = original.split(/\s+/).length > 4;
    if (script && long && !script.test(text)) say(path, `not in its own script: “${text}”`);
    // Galician and Spanish do share whole sentences.
    if (long && lang !== "es" && lang !== "gl" && text === original) say(path, "still in Spanish");
    if (long && lang !== "en" && text === english.get(path)) say(path, "still in English");
  }
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`${LANGS.length} languages, ${spanish.size} texts each.`);
