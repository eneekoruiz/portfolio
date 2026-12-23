"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { dirOf, isLang, LANG_KEY, type Lang } from "./config";
import { loadDictionary } from "./load";
import type { Dictionary } from "./types";

interface Locale {
  lang: Lang;
  /** Every text of the site in that language. */
  t: Dictionary;
  setLang: (lang: Lang) => void;
}

const LocaleContext = createContext<Locale | null>(null);

function remember(lang: Lang) {
  document.cookie = `${LANG_KEY}=${lang}; path=/; max-age=31536000; samesite=lax`;
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    /* The cookie is enough. */
  }
}

/**
 * The language of the page. The server picks it and sends its words along;
 * choosing another one downloads that dictionary and swaps it in.
 */
export function LocaleProvider({
  lang,
  dictionary,
  children,
}: {
  lang: Lang;
  dictionary: Dictionary;
  children: ReactNode;
}) {
  const [locale, setLocale] = useState({ lang, t: dictionary });
  const wanted = useRef(lang);

  const change = useCallback(async (next: Lang) => {
    if (wanted.current === next) return;
    const previous = wanted.current;
    wanted.current = next;
    try {
      const t = await loadDictionary(next);
      // Two quick choices in a row: only the last one counts.
      if (wanted.current !== next) return;
      document.documentElement.lang = next;
      document.documentElement.dir = dirOf(next);
      setLocale({ lang: next, t });
    } catch {
      if (wanted.current === next) wanted.current = previous;
    }
  }, []);

  const setLang = useCallback(
    (next: Lang) => {
      remember(next);
      void change(next);
    },
    [change],
  );

  useEffect(() => {
    // Someone who chose a language before there was a cookie for it.
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(LANG_KEY);
    } catch {
      /* Storage may be unavailable. */
    }
    if (isLang(saved) && saved !== wanted.current) setLang(saved);
    // Chosen in another tab.
    const onStorage = (event: StorageEvent) => {
      if (event.key === LANG_KEY && isLang(event.newValue)) void change(event.newValue);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [change, setLang]);

  const value = useMemo(() => ({ ...locale, setLang }), [locale, setLang]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const locale = useContext(LocaleContext);
  if (!locale) throw new Error("useLocale must be used inside LocaleProvider");
  return locale;
}
