"use client";

import { useLayoutEffect, useRef, type CSSProperties } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { PROJECTS, type ProjectId } from "../../data/showcase";
import { useLocale } from "../../i18n/LocaleProvider";
import { useMotionEnabled } from "../../hooks/useMotionEnabled";
import { useTilt } from "../../hooks/useTilt";
import { DemoLink } from "./Demo";
import { ProductStage } from "./ProductStage";
import { ProjectName } from "./ProjectName";

/** The middle of an element, counted from another around it, before any transform. */
function middle(el: HTMLElement, around: HTMLElement) {
  let x = el.offsetWidth / 2;
  let y = el.offsetHeight / 2;
  for (let at: HTMLElement | null = el; at && at !== around; at = at.offsetParent as HTMLElement | null) {
    x += at.offsetLeft + (at === el ? 0 : at.clientLeft);
    y += at.offsetTop + (at === el ? 0 : at.clientTop);
  }
  return { x, y };
}

/**
 * The first screen of a case study. The name stands on the project's own
 * sand with the product lying in front of it; as the page scrolls the name
 * sinks away and the product rises, turns to face the reader and can be
 * opened. The movement is CSS tied to the scroll (showcase.css), so it never
 * runs behind the finger; where that is missing, the two simply stack.
 *
 * There is one "see it live", not two. It waits under the name, beating like
 * a heart; the product comes up behind it, and it ends in the middle of its
 * screen, which goes grey, in the colour of the project.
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
  const { tone, night, repo, site } = PROJECTS[id];
  const pin = useRef<HTMLDivElement>(null);
  const demo = useRef<HTMLSpanElement>(null);
  useTilt(pin, useMotionEnabled() && !still);

  // Where the button goes: the middle of the screen it ends on.
  useLayoutEffect(() => {
    const box = pin.current;
    const button = demo.current;
    const stage = box?.querySelector<HTMLElement>(".stage");
    if (still || !box || !button || !stage) return;
    const measure = () => {
      const screen = Array.from(stage.querySelectorAll<HTMLElement>(".screen")).find((one) => one.offsetWidth);
      if (!screen) return;
      const from = middle(button, box);
      const to = middle(screen, stage);
      box.style.setProperty("--to-x", `${box.clientWidth / 2 + to.x - stage.offsetWidth / 2 - from.x}px`);
      box.style.setProperty("--to-y", `${to.y - stage.offsetHeight / 2 - from.y}px`);
    };
    measure();
    const watch = new ResizeObserver(measure);
    for (const el of [box, stage, button.offsetParent ?? button]) watch.observe(el);
    return () => watch.disconnect();
  }, [still, id]);

  return (
    <section
      className="case-hero"
      data-umbral-destination={still ? undefined : id}
      data-night={night ? "" : undefined}
      style={{ "--tone": tone } as CSSProperties}
    >
      <div ref={pin} className="case-hero-pin tinted" data-demo={site ? "" : undefined}>
        <div className="case-hero-head">
          <ProjectName id={id} as={still ? "p" : "h1"} />
          <p className="case-hero-line" data-enter>
            {t.cases[id].line}
          </p>
          <div className="case-hero-links" data-enter>
            {site && (
              <span ref={demo} className="case-hero-demo">
                <DemoLink id={id} className="pill">
                  <Play size={15} fill="currentColor" aria-hidden="true" />
                  {t.projects.demo}
                </DemoLink>
              </span>
            )}
            {repo && (
              <a className="pill pill-ghost case-hero-code" href={repo} target="_blank" rel="noopener noreferrer">
                {t.projects.code}
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
        <div className="case-hero-stage">
          <ProductStage id={id} load="now" />
          {/* Anywhere on the product opens it, not only the button. */}
          {!still && <DemoLink id={id} className="case-hero-hit" tabIndex={-1} aria-hidden="true" />}
        </div>
      </div>
    </section>
  );
}
