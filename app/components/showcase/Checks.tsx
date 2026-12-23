"use client";

import { useCallback, useRef } from "react";
import { useLocale } from "../../i18n/LocaleProvider";
import { Hourglass } from "../motion/Hourglass";

/** The checks a change goes through, by the name of the tool that does each. */
const TOOLS = ["Vitest", "Playwright", "CodeQL", "Gitleaks", "npm audit"];

/** What every change to Recordatorios goes through, timed by an hourglass. */
export function Checks() {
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
    <section className="case-checks">
      <h2>{t.checks.title}</h2>
      <ol ref={listRef}>
        {TOOLS.map((tool, i) => (
          <li key={tool} data-passed="">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="10.5" />
              <circle cx="12" cy="12" r="10.5" pathLength="1" />
              <path d="m7.4 12.4 3.1 3.1 6.1-6.6" pathLength="1" />
            </svg>
            <strong dir="ltr">{tool}</strong>
            <span>{t.checks.steps[i]}</span>
          </li>
        ))}
      </ol>
      <Hourglass label={t.checks.turn} onRun={run} />
    </section>
  );
}
