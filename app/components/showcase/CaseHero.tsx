"use client";

import { useRef, type CSSProperties } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { PROJECTS, type ProjectId } from "../../data/showcase";
import { useLocale } from "../../i18n/LocaleProvider";
import { useMotionEnabled } from "../../hooks/useMotionEnabled";
import { useTilt } from "../../hooks/useTilt";
import { DemoLink } from "./Demo";
import { ProductStage } from "./ProductStage";
import { ProjectName } from "./ProjectName";

/**
 * The first screen of a case study. The name stands on the project's own
 * sand with the product lying in front of it; as the page scrolls the name
 * sinks away and the product rises, turns to face the reader and can be
 * opened. The movement is CSS tied to the scroll (showcase.css), so it never
 * runs behind the finger; where that is missing, the two simply stack.
 */
export function CaseHero({
  id,
  still = false,
}: {
  id: ProjectId;
  /** The copy that the transition flies in: nothing on it can be used. */
  still?: boolean;
}) {
  const { t } = useLocale();
  const { tone, repo } = PROJECTS[id];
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
            <DemoLink id={id} className="pill">
              <Play size={15} fill="currentColor" aria-hidden="true" />
              {t.projects.demo}
            </DemoLink>
            {repo && (
              <a className="pill pill-ghost" href={repo} target="_blank" rel="noopener noreferrer">
                {t.projects.code}
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
        <div className="case-hero-stage">
          <ProductStage id={id} load="now" />
          {!still && (
            <DemoLink id={id} className="case-hero-play" tabIndex={-1} aria-hidden="true">
              <span className="pill">
                <Play size={15} fill="currentColor" />
                {t.projects.demo}
              </span>
            </DemoLink>
          )}
        </div>
      </div>
    </section>
  );
}
