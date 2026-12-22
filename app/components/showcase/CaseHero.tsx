"use client";

import { useRef, type CSSProperties } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { PROJECTS, type ProjectId } from "../../data/showcase";
import { useLocale } from "../../i18n/LocaleProvider";
import { useMotionEnabled } from "../../hooks/useMotionEnabled";
import { useTilt } from "../../hooks/useTilt";
import { ProductStage } from "./ProductStage";
import { ProjectName } from "./ProjectName";

interface CaseHeroProps {
  id: ProjectId;
  /** Opens the live product over the page. */
  onDemo?: () => void;
  /** The copy that the transition flies in: nothing on it can be used. */
  still?: boolean;
}

/**
 * The first screen of a case study. The name stands on the project's own
 * sand with the product lying in front of it; as the page scrolls the name
 * sinks away and the product rises, turns to face the reader and can be
 * opened. The movement is CSS tied to the scroll (showcase.css), so it never
 * runs behind the finger; where that is missing, the two simply stack.
 */
export function CaseHero({ id, onDemo, still = false }: CaseHeroProps) {
  const { t } = useLocale();
  const { tone, repo, site } = PROJECTS[id];
  const pin = useRef<HTMLDivElement>(null);
  useTilt(pin, useMotionEnabled() && !still);
  return (
    <section
      className="case-hero"
      data-umbral-destination={still ? undefined : id}
      style={{ "--tone": tone } as CSSProperties}
    >
      <div ref={pin} className="case-hero-pin tinted">
        <div className="case-hero-head">
          <ProjectName id={id} as={still ? "p" : "h1"} />
          <p className="case-hero-line" data-enter>
            {t.cases[id].line}
          </p>
          <div className="case-hero-links" data-enter>
            {site && (
              <button type="button" className="pill" onClick={onDemo}>
                <Play size={15} fill="currentColor" aria-hidden="true" />
                {t.projects.demo}
              </button>
            )}
            {repo && (
              <a className="pill pill-ghost" href={repo} target="_blank" rel="noopener noreferrer">
                {t.projects.code}
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
        <div className="case-hero-stage">
          <ProductStage id={id} eager />
          {site && !still && (
            <button type="button" className="case-hero-play" onClick={onDemo} tabIndex={-1} aria-hidden="true">
              <span className="pill">
                <Play size={15} fill="currentColor" />
                {t.projects.demo}
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
