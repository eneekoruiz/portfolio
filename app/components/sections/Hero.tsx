"use client";

import { useRef, type CSSProperties, type MouseEvent } from "react";
import { useHeroCamera } from "../../hooks/useHeroCamera";
import { useMotionEnabled } from "../../hooks/useMotionEnabled";
import { useNameFit } from "../../hooks/useNameFit";
import { useTypeMorph } from "../../hooks/useTypeMorph";
import { useLocale } from "../../i18n/LocaleProvider";
import { triggerTectonicImpact } from "../../lib/tectonic";
import { SandField } from "../motion/SandField";

/**
 * The name, letter by letter. The numbers are how each one leans (degrees)
 * and sits off the line (em) in the carved face: stones never stand quite
 * straight.
 */
const NAME: [letter: string, lean: number, drop: number][][] = [
  [["E", -2.4, 0.02], ["n", 1.8, -0.025], ["e", -1.2, 0.012], ["k", 2.6, -0.018], ["o", -1.6, 0.028]],
  [["R", 1.5, -0.02], ["u", -2.1, 0.024], ["i", 2.8, -0.03], ["z", -1.3, 0.015]],
];

/** A button on the sand hits it. */
const hit = (event: MouseEvent) => triggerTectonicImpact(event.clientX, event.clientY, 1.15);

/**
 * The first screen: a bed of sand seen from above and the name standing on it
 * in sandstone (SandField). It arrives with the opening (CinematicOverture),
 * changes typeface now and then (useTypeMorph), gives under the pointer, and
 * turns into a skyline when the page scrolls on (useHeroCamera).
 */
export function Hero({ intro }: { intro: boolean }) {
  const { t } = useLocale();
  const enabled = useMotionEnabled();
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  useNameFit(titleRef);
  useHeroCamera(heroRef, enabled && !intro);
  useTypeMorph(titleRef, enabled && !intro);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="hero"
      data-cinematic={intro ? "" : undefined}
      data-cursor-draw={enabled ? "" : undefined}
    >
      <SandField stageRef={heroRef} titleRef={titleRef} enabled={enabled} standing={!intro} />
      <div className="hero-words">
        <h1 ref={titleRef} data-sand-name dir="ltr" className="hero-title">
          <span className="sr-only">Eneko Ruiz</span>
          {NAME.map((line, i) => (
            <span key={i} data-line className="hero-line" aria-hidden="true">
              {line.map(([letter, lean, drop], j) => (
                <span
                  key={j}
                  data-letter
                  className="sand-letter"
                  style={{ "--lean": `${lean}deg`, "--off": `${drop}em` } as CSSProperties}
                >
                  {letter}
                </span>
              ))}
            </span>
          ))}
        </h1>
        <p data-cine-ui data-sand-calm className="hero-role">
          {t.role.replace(/Full[ -]Stack/, (name) => name.replace(" ", "\u00a0").replace("-", "\u2011"))}
        </p>
      </div>
      <div data-cine-ui className="hero-actions">
        <a href="#work" className="pill" onClick={hit}>
          {t.cta.work}
        </a>
        <a href="#contact" className="pill pill-ghost" onClick={hit}>
          {t.cta.contact}
        </a>
      </div>
    </section>
  );
}
