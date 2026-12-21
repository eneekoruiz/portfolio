"use client";

import type { MouseEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Lang } from "../../types";
import { SectionFrame } from "./SectionFrame";
import { useUmbral } from "../motion/UmbralProvider";
import { PROJ_THEMES, DEFAULT_THEME } from "../../data/config";
import { saveNavState } from "../../lib/navigationPersistence";
import {
  CLIENT_PROJECTS,
  CLIENTS_DATES,
  EXPERIENCE,
  INTERNSHIP,
  OPEN_PROJECT,
} from "../../data/experience";

/** "React · Supabase · PostgreSQL": the stack read as a line, not as pills. */
function StackLine({ stack }: { stack: readonly string[] }) {
  if (stack.length === 0) return null;
  return <p className="xp-stack">{stack.join(" · ")}</p>;
}

/**
 * Experience, the strongest part of the CV, set as a timeline rather than a
 * wall of cards: dates on the left, the internship as the lead entry, and
 * the client projects as an index of rows (no client names), each row the
 * link into its case study.
 */
export function Experience({ lang }: { lang: Lang }) {
  const copy = EXPERIENCE[lang] ?? EXPERIENCE.es;
  const navigate = useUmbral();
  const openLabel = OPEN_PROJECT[lang] ?? OPEN_PROJECT.es;

  // Same hand-off into the case study as a card in the projects reel; a
  // modified click (new tab, etc.) is left to the browser.
  const openCaseStudy = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    saveNavState({ openIdx: null, scrollY: window.scrollY });
    navigate({ source: event.currentTarget, id, color: (PROJ_THEMES[id] ?? DEFAULT_THEME).color, url: `/work/${id}` });
  };

  return (
    <SectionFrame id="experience" label={copy.label} title={copy.title}>
      <ol className="xp-timeline relative z-10" role="list">
        <li className="xp-entry" data-section-reveal>
          <time className="xp-when">{INTERNSHIP.dates}</time>
          <div className="xp-body">
            <h3 className="xp-role">{copy.internRole}</h3>
            <p className="xp-org">{INTERNSHIP.company}</p>
            <p className="xp-desc">{copy.internDesc}</p>
            <StackLine stack={INTERNSHIP.stack} />
          </div>
        </li>

        <li className="xp-entry" data-section-reveal>
          <time className="xp-when">{CLIENTS_DATES}</time>
          <div className="xp-body">
            <h3 className="xp-role">{copy.clientsTitle}</h3>
            <ol className="xp-clients" role="list">
              {CLIENT_PROJECTS.map(({ key, brand, stack, caseStudy }, i) => {
                const item = copy.clients[key];
                if (!item) return null;
                const inner = (
                  <>
                    <span className="xp-client-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <span className="xp-client-main">
                      <span data-project-title className="xp-client-name">{brand}</span>
                      {/* What it is, in the reader's language: "Salón de belleza". */}
                      <span className="xp-client-kind">{item.name}</span>
                      <span className="xp-client-desc">{item.desc}</span>
                    </span>
                    <span className="xp-client-stack">{stack.join(" · ")}</span>
                    {caseStudy && (
                      <span className="xp-client-open">
                        {openLabel}
                        <span className="xp-client-arrow" aria-hidden="true">
                          <ArrowUpRight size={16} strokeWidth={2} />
                        </span>
                      </span>
                    )}
                  </>
                );
                return (
                  <li key={key} className="xp-client-item">
                    {caseStudy ? (
                      <a
                        href={`/work/${caseStudy}`}
                        onClick={(event) => openCaseStudy(event, caseStudy)}
                        className="xp-client experience-client experience-open"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="xp-client experience-client">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </li>
      </ol>
    </SectionFrame>
  );
}
