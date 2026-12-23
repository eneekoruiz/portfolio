"use client";

import { memo, useId, useRef, type CSSProperties, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { PROJECTS, type ProjectId } from "../../data/showcase";
import { useLocale } from "../../i18n/LocaleProvider";
import { useMotionEnabled } from "../../hooks/useMotionEnabled";
import { useTilt } from "../../hooks/useTilt";
import { plainClick } from "../../lib/plain-click";
import { DemoLink } from "./Demo";
import { useJourney } from "./JourneyProvider";
import { ProductStage } from "./ProductStage";
import { ProjectName } from "./ProjectName";
import { Stack } from "./Stack";

interface ProjectCardProps {
  id: ProjectId;
  /** The sheet with the short version of the story is up. */
  open: boolean;
  onToggle: (id: ProjectId) => void;
  /** One of the first: its product loads before it is needed. */
  soon?: boolean;
}

/**
 * A project on its own sand: what it is called, what it is, and the product
 * itself. A click anywhere on the card opens the case study; "Detalles" lifts
 * a sheet with the short version without leaving the reel.
 */
export const ProjectCard = memo(function ProjectCard({ id, open, onToggle, soon }: ProjectCardProps) {
  const { t } = useLocale();
  const { tone, stack, repo } = PROJECTS[id];
  const copy = t.cases[id];
  const card = useRef<HTMLElement>(null);
  const details = useRef<HTMLButtonElement>(null);
  const sheet = useId();
  const journey = useJourney();
  useTilt(card, useMotionEnabled());

  const explore = (event: MouseEvent) => {
    if (!plainClick(event) || !card.current) return;
    event.preventDefault();
    journey.open(id, card.current);
  };
  /** The links and buttons on it answer for themselves. */
  const onCard = (event: MouseEvent) => {
    if (!(event.target as Element).closest("a, button, .project-sheet")) explore(event);
  };
  const close = () => {
    // At once: until then the card under the sheet is inert and can't have the focus.
    flushSync(() => onToggle(id));
    details.current?.focus({ preventScroll: true });
  };

  return (
    <article
      ref={card}
      className="project-card tinted"
      data-project-card={id}
      data-open={open ? "" : undefined}
      style={{ "--tone": tone } as CSSProperties}
      onClick={onCard}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") close();
      }}
    >
      <ProductStage id={id} load={soon ? "soon" : "lazy"} />
      <div className="project-card-text" inert={open}>
        <div>
          <ProjectName id={id} />
          <p className="project-card-line">{copy.line}</p>
        </div>
        <div>
          <Stack className="project-card-stack" names={stack.slice(0, 5)} />
          <div className="project-card-actions">
            <a href={`/work/${id}`} className="pill project-card-link" onClick={explore}>
              {t.projects.explore}
              <ArrowRight size={17} aria-hidden="true" className="flip-rtl" />
            </a>
            <button
              ref={details}
              type="button"
              className="pill pill-ghost"
              data-details
              aria-expanded={open}
              aria-controls={sheet}
              onClick={() => onToggle(id)}
            >
              {t.projects.details}
            </button>
          </div>
        </div>
      </div>

      <div id={sheet} className="project-sheet" inert={!open}>
        <button type="button" className="project-sheet-close" aria-label={t.ui.close} onClick={close}>
          <X size={20} aria-hidden="true" />
        </button>
        <div className="project-sheet-body" data-no-drag>
          <p className="project-sheet-problem">{copy.problem}</p>
          {[copy.how, copy.result].map(({ title, text }) => (
            <div key={title}>
              <h4>{title}</h4>
              <p>{text}</p>
            </div>
          ))}
          <p className="project-sheet-links">
            <a href={`/work/${id}`} onClick={explore}>
              {t.projects.explore}
              <ArrowRight size={16} aria-hidden="true" className="flip-rtl" />
            </a>
            <DemoLink id={id}>{t.projects.demo}</DemoLink>
            {repo && (
              <a href={repo} target="_blank" rel="noopener noreferrer">
                {t.projects.code}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}
          </p>
        </div>
      </div>
    </article>
  );
});
