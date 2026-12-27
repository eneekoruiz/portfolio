"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PROJECTS, REEL, wakeGame, type ProjectId } from "../../data/showcase";
import { projectName } from "../../lib/project-name";
import { useReel } from "../../hooks/useReel";
import { useLocale } from "../../i18n/LocaleProvider";
import { getReturnPoint } from "../../lib/return-point";
import { plainTitle } from "../../lib/titles";
import { SandTitle } from "../motion/SandTitle";
import { ProjectCard } from "../showcase/ProjectCard";

/** My projects: a reel of cards, each on its own sand. */
export function Projects() {
  const { t } = useLocale();
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  // Back from a case study: its card first.
  const [first] = useState(() => Math.max(0, (REEL as readonly ProjectId[]).indexOf(getReturnPoint()?.id ?? REEL[0])));
  const { index, slide, step } = useReel(track, first);
  const [open, setOpen] = useState<ProjectId | null>(null);
  const toggle = useCallback((id: ProjectId) => setOpen((now) => (now === id ? null : id)), []);

  // A sheet left open on a card that is no longer there would be a surprise.
  useEffect(() => setOpen(null), [index]);

  // The game's server sleeps: knock while the visitor is still on the way.
  useEffect(() => {
    if (!section.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        wakeGame();
      },
      { rootMargin: "100% 0px" },
    );
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={section} id="work" className="projects" aria-label={plainTitle(t.titles.work)}>
      <SandTitle text={t.titles.work} />
      <div ref={track} className="project-reel">
        {REEL.map((id, i) => (
          <ProjectCard key={id} id={id} open={open === id} onToggle={toggle} soon={i < 2} />
        ))}
      </div>
      <div className="project-pager">
        <div className="project-tabs">
          {REEL.map((id, i) => (
            <button
              key={id}
              type="button"
              data-face={PROJECTS[id].face}
              aria-current={i === index ? "true" : undefined}
              aria-label={projectName(id, t)}
              onClick={() => slide(i)}
            >
              <span>{projectName(id, t)}</span>
            </button>
          ))}
        </div>
        <button
          type="button"
          className="round"
          aria-label={t.projects.prev}
          disabled={index === 0}
          onClick={() => step(-1)}
        >
          <ArrowLeft size={20} aria-hidden="true" className="flip-rtl" />
        </button>
        <button
          type="button"
          className="round"
          aria-label={t.projects.next}
          disabled={index === REEL.length - 1}
          onClick={() => step(1)}
        >
          <ArrowRight size={20} aria-hidden="true" className="flip-rtl" />
        </button>
      </div>
    </section>
  );
}
