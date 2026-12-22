"use client";

import { useCallback, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLocale } from "../../i18n/LocaleProvider";
import { Hourglass } from "../motion/Hourglass";
import { Section } from "./Section";

/** The checks a change goes through, by the name of the tool that does each. */
const CHECKS = ["Vitest", "Playwright", "CodeQL", "Gitleaks", "npm audit"];

/** Hello in the three languages I speak, each in one of the faces of the cover. */
const HELLO = [
  { word: "Kaixo", lang: "eu", face: "stone" },
  { word: "Hola", lang: "es", face: "serif" },
  { word: "Hello", lang: "en", face: "mono" },
] as const;

/** No cards here: an hourglass in the middle and what there is to say around it. */
export function About() {
  const { t } = useLocale();
  const listRef = useRef<HTMLOListElement>(null);

  // A run of the checks takes what the sand takes to come down.
  const run = useCallback((done: number) => {
    const rows = listRef.current?.children ?? [];
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i] as HTMLElement;
      const share = Math.max(0, Math.min(1, done * 1.04 * rows.length - i)).toFixed(3);
      if (row.dataset.share === share) continue;
      row.dataset.share = share;
      row.style.setProperty("--run", share);
      row.toggleAttribute("data-passed", share === "1.000");
    }
  }, []);

  return (
    <Section id="about" gesture="type" accent="mono">
      <div className="about">
        <div className="about-me">
          <p>{t.about.text}</p>
          <Link href="/curriculum" className="pill pill-ink">
            {t.cta.cv}
          </Link>
        </div>

        <Hourglass label={t.about.turn} onRun={run} />

        <div className="about-checks">
          <h3>{t.about.ci}</h3>
          <ol ref={listRef}>
            {CHECKS.map((tool, i) => (
              <li key={tool} data-passed="">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="10.5" />
                  <circle cx="12" cy="12" r="10.5" pathLength="1" />
                  <path d="m7.4 12.4 3.1 3.1 6.1-6.6" pathLength="1" />
                </svg>
                <strong dir="ltr">{tool}</strong>
                <span>{t.about.steps[i]}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="about-hello">
          <ul>
            {HELLO.map(({ word, lang, face }, i) => (
              <li key={lang}>
                <span lang={lang} dir="ltr" className="project-name" data-face={face}>
                  {word}
                </span>
                <span>{t.about.spoken[i]}</span>
              </li>
            ))}
          </ul>
          <p>{t.about.certificates}</p>
        </div>

        <p className="about-sand">
          {t.about.sand}
          <Link href="/lab">
            {t.about.play} <ArrowRight size={22} aria-hidden="true" className="flip-rtl" />
          </Link>
        </p>
      </div>
    </Section>
  );
}
