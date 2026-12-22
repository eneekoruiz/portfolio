"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLocale } from "../../i18n/LocaleProvider";
import { Sieve } from "../motion/Sieve";
import { Section } from "./Section";

/** The checks a change goes through, by the name of the tool that does each. */
const CHECKS = ["Vitest", "Playwright", "CodeQL", "Gitleaks", "npm audit"];

/** Hello in the three languages I speak, each in one of the faces of the cover. */
const HELLO = [
  { word: "Kaixo", lang: "eu", face: "stone" },
  { word: "Hola", lang: "es", face: "serif" },
  { word: "Hello", lang: "en", face: "mono" },
] as const;

const sand = (tone: string) => ({ "--tone": tone }) as CSSProperties;

export function About() {
  const { t } = useLocale();
  return (
    <Section id="about" gesture="type" accent="mono">
      <div className="about">
        <div className="about-me">
          <p>{t.about.text}</p>
          <Link href="/curriculum" className="pill pill-ink">
            {t.cta.cv}
          </Link>
        </div>

        <div className="about-ci tinted" style={sand("#0f5b46")}>
          <h3>{t.about.ci}</h3>
          <ol>
            {CHECKS.map((tool, i) => (
              <li key={tool}>
                <strong dir="ltr">{tool}</strong>
                <span>{t.about.steps[i]}</span>
              </li>
            ))}
          </ol>
          <Sieve meshes={CHECKS.length} />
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

        <Link href="/lab" className="about-sand tinted" style={sand("#b0521a")}>
          <span>{t.about.sand}</span>
          <strong>
            {t.about.play} <ArrowRight size={22} aria-hidden="true" className="flip-rtl" />
          </strong>
        </Link>
      </div>
    </Section>
  );
}
