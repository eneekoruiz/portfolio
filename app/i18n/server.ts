import { cookies, headers } from "next/headers";
import { cache } from "react";
import { isLang, LANG_KEY, type Lang } from "./config";
import { loadDictionary } from "./load";

/** First language of an Accept-Language header that the site speaks. */
export function preferredLang(header: string | null): Lang | null {
  if (!header) return null;
  const wanted = header
    .split(",")
    .map((part) => {
      const [tag, ...rest] = part.trim().split(";");
      const q = rest.find((r) => r.trim().startsWith("q="));
      return { code: tag.toLowerCase().split("-")[0], q: q ? Number(q.trim().slice(2)) || 0 : 1 };
    })
    .filter(({ q }) => q > 0)
    .sort((a, b) => b.q - a.q);
  return wanted.map(({ code }) => code).find(isLang) ?? null;
}

/** What the visitor chose; if nothing yet, what their browser asks for; if not, Spanish. */
export const getLocale = cache(async () => {
  const saved = (await cookies()).get(LANG_KEY)?.value;
  const lang = isLang(saved)
    ? saved
    : (preferredLang((await headers()).get("accept-language")) ?? "es");
  return { lang, t: await loadDictionary(lang) };
});
