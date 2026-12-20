"use client";

import { useRef, type MouseEvent } from "react";
import { ArrowUpRight, Briefcase } from "lucide-react";
import type { Lang } from "../../types";
import { SectionFrame } from "./SectionFrame";
import { useMateriaSurface } from "../../hooks/useMateriaSurface";
import { useMotionEnabled } from "../../hooks/useMotionEnabled";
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

function StackList({ stack }: { stack: readonly string[] }) {
  if (stack.length === 0) return null;
  return (
    <ul className="experience-stack" role="list">
      {stack.map((tech) => (
        <li key={tech}>{tech}</li>
      ))}
    </ul>
  );
}

/**
 * Experience, the strongest part of the CV: the internship as one wide card
 * and the client projects (no client names) as a grid underneath.
 */
export function Experience({ lang }: { lang: Lang }) {
  const copy = EXPERIENCE[lang] ?? EXPERIENCE.es;
  const motion = useMotionEnabled();
  const internRef = useRef<HTMLElement>(null);
  useMateriaSurface(internRef, "#1f4bff", motion, 24);
  const navigate = useUmbral();

  // Same hand-off into the case study as a card in the projects reel; a
  // modified click (new tab, etc.) is left to the browser.
  const openCaseStudy = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const card = event.currentTarget.closest<HTMLElement>(".experience-client");
    if (!card) return;
    event.preventDefault();
    saveNavState({ openIdx: null, scrollY: window.scrollY });
    navigate({ source: card, id, color: (PROJ_THEMES[id] ?? DEFAULT_THEME).color, url: `/work/${id}` });
  };

  return (
    <SectionFrame id="experience" label={copy.label} title={copy.title}>
      <div className="experience-layout relative z-10">
        <article
          ref={internRef}
          data-section-reveal
          className="materia-surface experience-intern relative overflow-hidden rounded-[24px] border border-ink/15 bg-brand/5 p-5 md:p-8"
        >
          <div className="experience-head">
            <span className="philosophy-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] text-brand" aria-hidden="true">
              <Briefcase size={20} strokeWidth={1.75} />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-xl font-bold leading-tight tracking-[-0.04em] text-ink md:text-3xl">
                {copy.internRole}
              </h3>
              <p className="experience-company text-ink/80">
                {INTERNSHIP.company}
                <span aria-hidden="true"> · </span>
                <time className="tabular-nums">{INTERNSHIP.dates}</time>
              </p>
            </div>
          </div>
          <p className="experience-desc text-lead">{copy.internDesc}</p>
          <StackList stack={INTERNSHIP.stack} />
        </article>

        <div className="experience-clients-head" data-section-reveal>
          <h3 className="text-lg font-bold tracking-[-0.03em] text-ink md:text-xl">
            {copy.clientsTitle}
          </h3>
          <time className="tabular-nums text-ink/70">{CLIENTS_DATES}</time>
        </div>

        <ul className="experience-clients" role="list">
          {CLIENT_PROJECTS.map(({ key, stack, caseStudy }) => {
            const item = copy.clients[key];
            if (!item) return null;
            return (
              <li
                key={key}
                data-section-reveal
                className="materia-surface experience-client relative overflow-hidden rounded-[20px] border border-ink/15 bg-page/75 p-5"
              >
                <h4 data-project-title className="text-base font-bold leading-snug tracking-[-0.02em] text-ink md:text-lg">
                  {item.name}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-lead">{item.desc}</p>
                <StackList stack={stack} />
                {caseStudy && (
                  <a
                    href={`/work/${caseStudy}`}
                    onClick={(event) => openCaseStudy(event, caseStudy)}
                    className="experience-open"
                  >
                    {OPEN_PROJECT[lang] ?? OPEN_PROJECT.es}
                    <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </SectionFrame>
  );
}
