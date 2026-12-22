"use client";

import { useRef, type CSSProperties, type MouseEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { LanguagePicker } from "../../components/navigation/LanguagePicker";
import { ThemeToggle } from "../../components/navigation/ThemeToggle";
import { CaseHero } from "../../components/showcase/CaseHero";
import { Code } from "../../components/showcase/Code";
import { DemoLink } from "../../components/showcase/Demo";
import { useJourney } from "../../components/showcase/JourneyProvider";
import { ProductStage } from "../../components/showcase/ProductStage";
import { Stack } from "../../components/showcase/Stack";
import { ProjectName } from "../../components/showcase/ProjectName";
import { useAwayOnScroll } from "../../hooks/useAwayOnScroll";
import { nextProject, PROJECTS, type ProjectId } from "../../data/showcase";
import { SNIPPETS } from "../../data/snippets";
import { useLocale } from "../../i18n/LocaleProvider";
import { plainClick } from "../../lib/plain-click";

/** The way on: the next case study, waiting on its own sand. */
function Next({ id }: { id: ProjectId }) {
  const { t } = useLocale();
  const journey = useJourney();
  const card = useRef<HTMLAnchorElement>(null);
  const open = (event: MouseEvent) => {
    if (!plainClick(event) || !card.current) return;
    event.preventDefault();
    journey.open(id, card.current);
  };
  return (
    <a
      ref={card}
      href={`/work/${id}`}
      className="case-next tinted"
      style={{ "--tone": PROJECTS[id].tone } as CSSProperties}
      onClick={open}
    >
      <span className="case-next-text">
        <span className="case-next-label">
          {t.projects.next} <ArrowRight size={20} aria-hidden="true" className="flip-rtl" />
        </span>
        <ProjectName id={id} as="span" />
      </span>
      <ProductStage id={id} small />
    </a>
  );
}

/**
 * A case study, told in five steps: the product, the problem, how it works,
 * the part worth looking at (with its real code) and how it ended.
 */
export function CaseStudy({ id }: { id: ProjectId }) {
  const { t } = useLocale();
  const journey = useJourney();
  const barRef = useRef<HTMLElement>(null);
  useAwayOnScroll(barRef);
  const { flow, file, kind, repo, stack, tone } = PROJECTS[id];
  const { problem, how, detail, result } = t.cases[id];
  const back = (event: MouseEvent) => {
    if (!plainClick(event)) return;
    event.preventDefault();
    journey.close(id);
  };

  return (
    <div className="case" style={{ "--tone": tone } as CSSProperties}>
      <header ref={barRef} className="case-bar">
        <a href="/" className="tool" onClick={back}>
          <ArrowLeft size={18} aria-hidden="true" className="flip-rtl" />
          <span>{t.ui.back}</span>
        </a>
        <div className="navbar-tools">
          <LanguagePicker />
          <ThemeToggle />
        </div>
      </header>

      <main id="main-content">
        <CaseHero id={id} />

        <section className="case-problem">
          <h2>{t.projects.problem}</h2>
          <p>{problem}</p>
        </section>

        <section className="case-how">
          <div>
            <h2>{how.title}</h2>
            <p>{how.text}</p>
          </div>
          <ol dir="ltr">
            {flow.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>

        <section className="case-detail tinted">
          <div>
            <h2>{detail.title}</h2>
            <p>{detail.text}</p>
          </div>
          <figure>
            <figcaption dir="ltr">{file}</figcaption>
            <Code text={SNIPPETS[id]} />
          </figure>
        </section>

        <section className="case-result">
          <div>
            <h2>{result.title}</h2>
            <p>{result.text}</p>
          </div>
          <div>
            <dl>
              <dt>{t.projects[kind]}</dt>
              <Stack as="dd" names={stack} />
            </dl>
            <p className="case-links">
              <DemoLink id={id} className="pill pill-ink">
                {t.projects.demo}
              </DemoLink>
              {repo && (
                <a href={repo} target="_blank" rel="noopener noreferrer" className="pill pill-ghost">
                  {t.projects.code}
                </a>
              )}
            </p>
          </div>
        </section>
      </main>

      <Next id={nextProject(id)} />
    </div>
  );
}
