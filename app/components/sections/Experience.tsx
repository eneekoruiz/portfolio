"use client";

import { useId, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { CLIENTS, PROJECTS, type ProjectId } from "../../data/showcase";
import { useLocale } from "../../i18n/LocaleProvider";
import { plainClick } from "../../lib/plain-click";
import { projectName } from "../../lib/project-name";
import { getReturnPoint } from "../../lib/return-point";
import { useJourney } from "../showcase/JourneyProvider";
import { ProjectName } from "../showcase/ProjectName";
import { ProductStage } from "../showcase/ProductStage";
import { Section } from "./Section";

/**
 * One client. Closed, only the edge with its name shows, like the spine of a
 * book on a shelf; open, it is a card like the ones of my own projects.
 */
function Panel({ id, i, open, onOpen }: { id: ProjectId; i: number; open: boolean; onOpen: (i: number) => void }) {
  const { t } = useLocale();
  const journey = useJourney();
  const panel = useRef<HTMLElement>(null);
  const body = useId();
  const { face, tone } = PROJECTS[id];
  const name = projectName(id, t);
  const explore = (event: MouseEvent) => {
    if (!plainClick(event) || !panel.current) return;
    event.preventDefault();
    journey.open(id, panel.current);
  };
  return (
    <article
      ref={panel}
      className="panel tinted"
      data-project-card={id}
      data-open={open ? "" : undefined}
      style={{ "--tone": tone, "--i": i } as CSSProperties}
    >
      <h4 className="panel-spine">
        <button type="button" aria-expanded={open} aria-controls={body} onClick={() => onOpen(i)}>
          <span
            data-face={face}
            data-told={PROJECTS[id].name ? undefined : ""}
            dir="auto"
            style={{ "--long": name.length } as CSSProperties}
          >
            {name}
          </span>
        </button>
      </h4>
      <div id={body} className="panel-body" inert={!open}>
        <div className="panel-text">
          <ProjectName id={id} as="p" />
          <p className="project-card-line">{t.cases[id].line}</p>
          <a href={`/work/${id}`} className="pill project-card-link" onClick={explore}>
            {t.projects.explore}
          </a>
        </div>
        <ProductStage id={id} small />
      </div>
    </article>
  );
}

/** Where I have worked and studied, and who for. */
export function Experience() {
  const { t } = useLocale();
  // Back from a client's case study: its panel is the open one.
  const [open, setOpen] = useState(() =>
    Math.max(0, (CLIENTS as readonly ProjectId[]).indexOf(getReturnPoint()?.id ?? CLIENTS[0])),
  );
  return (
    <Section id="experience" gesture="stamp">
      <article className="job">
        <h3>SST Pro Dynamics</h3>
        <div>
          <p className="job-role">
            {t.experience.role}
            <span className="period">{t.experience.when}</span>
          </p>
          <p className="job-text">{t.experience.text}</p>
        </div>
      </article>
      <article className="job">
        <h3 dir="ltr">UPV/EHU</h3>
        <div>
          <p className="job-role">
            {t.experience.degree.title}
            <span className="period">{t.experience.degree.when}</span>
          </p>
          <p className="job-text">{t.experience.degree.text}</p>
        </div>
      </article>
      <header className="deck-head">
        <h3>{t.experience.clients}</h3>
        <span className="period">{t.experience.clientsWhen}</span>
      </header>
      <div className="deck" data-first={open === 0 ? "" : undefined} style={{ "--open": open } as CSSProperties}>
        {CLIENTS.map((id, i) => (
          <Panel key={id} id={id} i={i} open={i === open} onOpen={setOpen} />
        ))}
      </div>
    </Section>
  );
}
