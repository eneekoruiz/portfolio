"use client";

import { useId, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { CLIENTS, PROJECTS, type ProjectId } from "../../data/showcase";
import { useLocale } from "../../i18n/LocaleProvider";
import { plainClick } from "../../lib/plain-click";
import { getReturnPoint } from "../../lib/return-point";
import { useJourney } from "../showcase/JourneyProvider";
import { ProjectName } from "../showcase/ProjectName";
import { ProductStage } from "../showcase/ProductStage";
import { Section } from "./Section";

/** From one month to another, the way each language says it. */
function Period({ from, to }: { from: string; to: string }) {
  const { lang } = useLocale();
  const text = new Intl.DateTimeFormat(lang, { month: "long", year: "numeric", timeZone: "UTC" }).formatRange(
    new Date(from),
    new Date(to),
  );
  // The server and the browser may not agree on a space.
  return (
    <span className="period" suppressHydrationWarning>
      {text}
    </span>
  );
}

/**
 * One client. Closed, only the edge with its name shows, like the spine of a
 * book on a shelf; open, it is a card like the ones of my own projects.
 */
function Panel({ id, i, open, onOpen }: { id: ProjectId; i: number; open: boolean; onOpen: (i: number) => void }) {
  const { t } = useLocale();
  const journey = useJourney();
  const panel = useRef<HTMLElement>(null);
  const body = useId();
  const { name, face, tone } = PROJECTS[id];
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
          <span data-face={face} dir="ltr">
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

/** Where I have worked, and who for. */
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
            <Period from="2026-05-01" to="2026-08-01" />
          </p>
          <p className="job-text">{t.experience.text}</p>
        </div>
      </article>
      <header className="deck-head">
        <h3>{t.experience.clients}</h3>
        <Period from="2026-04-01" to="2026-08-01" />
      </header>
      <div className="deck" data-first={open === 0 ? "" : undefined} style={{ "--open": open } as CSSProperties}>
        {CLIENTS.map((id, i) => (
          <Panel key={id} id={id} i={i} open={i === open} onOpen={setOpen} />
        ))}
      </div>
    </Section>
  );
}
