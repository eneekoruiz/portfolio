"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, Wind } from "lucide-react";
import Link from "next/link";
import { useLocale } from "../i18n/LocaleProvider";
import { grainsOn } from "../lib/sand/grains";

const LONGEST = 14;

export function SandLab() {
  const { t } = useLocale();
  const canvas = useRef<HTMLCanvasElement>(null);
  const sand = useRef<ReturnType<typeof grainsOn>>(null);
  const [word, setWord] = useState("Eneko");
  const [wind, setWind] = useState(false);

  useEffect(() => {
    if (!canvas.current) return;
    sand.current = grainsOn(canvas.current);
    return () => sand.current?.stop();
  }, []);
  useEffect(() => sand.current?.setWind(wind), [wind]);

  const write = (event: FormEvent) => {
    event.preventDefault();
    setWind(false);
    sand.current?.write(word);
  };

  return (
    <main id="main-content" className="lab">
      <canvas ref={canvas} role="img" aria-label={t.about.play} />
      <header>
        <Link href="/" className="tool">
          <ArrowLeft size={18} aria-hidden="true" className="flip-rtl" />
          <span>{t.ui.back}</span>
        </Link>
        <h1>{t.about.play}</h1>
        <p>{t.lab.hint}</p>
      </header>
      <form onSubmit={write}>
        <input
          value={word}
          maxLength={LONGEST}
          aria-label={t.lab.word}
          placeholder={t.lab.word}
          autoComplete="off"
          enterKeyHint="done"
          onChange={(event) => setWord(event.target.value)}
        />
        <button type="submit" className="pill pill-ink">
          {t.lab.write}
        </button>
        <button type="button" className="pill pill-ghost" aria-pressed={wind} onClick={() => setWind((on) => !on)}>
          <Wind size={18} aria-hidden="true" /> {t.lab.wind}
        </button>
      </form>
    </main>
  );
}
