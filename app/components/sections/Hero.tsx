"use client";

import { useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useSpringHover } from "../../hooks/useSpringHover";
import { useMotionPolicy } from "../../hooks/useMotionEnabled";
import { SignatureLink } from "../ui/SignatureLink";
import { SandField } from "../motion/SandField";
import { triggerTectonicImpact } from "../../lib/tectonic";
import type { Tx } from "../../types";
import { useHeroCamera } from "../../hooks/useHeroCamera";
import { useNameFit } from "../../hooks/useNameFit";
import { useTypeMorph } from "../../hooks/useTypeMorph";

/**
 * The name, letter by letter. The numbers are how each one leans (degrees)
 * and sits off the line (em) in the carved face: stones never stand quite
 * straight.
 */
const NAME: [letter: string, lean: number, drop: number][][] = [
  [["E", -2.4, 0.02], ["n", 1.8, -0.025], ["e", -1.2, 0.012], ["k", 2.6, -0.018], ["o", -1.6, 0.028]],
  [["R", 1.5, -0.02], ["u", -2.1, 0.024], ["i", 2.8, -0.03], ["z", -1.3, 0.015]],
];

interface HeroProps {
  t: Tx;
  reduced: boolean;
  phase: string;
}

/**
 * The first screen: a bed of sand seen from above and the name standing on it
 * in sandstone (SandField). It arrives with the opening (CinematicOverture),
 * changes typeface now and then (useTypeMorph), gives under the pointer, and
 * turns into a skyline when the page scrolls on (useHeroCamera).
 */
export function Hero({ t, reduced, phase }: HeroProps) {
  const { enabled: motion } = useMotionPolicy();
  const enabled = motion && !reduced;
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const intro = phase === "overture";
  useNameFit(titleRef);
  useHeroCamera(heroRef, enabled && !intro);
  useTypeMorph(titleRef, enabled && !intro);
  const contactRef = useSpringHover<HTMLAnchorElement>(enabled, 6);

  const scrollTo = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    triggerTectonicImpact(event.clientX, event.clientY, 1.15);
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    if (enabled && window.__lenis)
      window.__lenis.scrollTo(target, { offset: -90 });
    else
      window.scrollTo({
        top: Math.max(0, target.getBoundingClientRect().top + scrollY - 90),
        behavior: "instant",
      });
    history.replaceState(null, "", `#${id}`);
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  };
  return (
    <section
      ref={heroRef}
      id="hero"
      aria-label="Eneko Ruiz"
      data-cinematic={intro ? "" : undefined}
      data-cursor-draw={enabled ? "" : undefined}
      className="materia-hero relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-5 pt-24 pb-8 md:px-10 md:pt-28 md:pb-12"
    >
      <SandField stageRef={heroRef} titleRef={titleRef} enabled={enabled} standing={!intro} />
      <div className="hero-composition relative z-10 mx-auto my-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center py-2 text-center md:py-3">
        <h1 ref={titleRef} data-sand-name dir="ltr" className="hero-title">
          <span className="sr-only">Eneko Ruiz</span>
          {NAME.map((line, i) => (
            <span key={i} data-line className="hero-line" aria-hidden="true">
              {line.map(([letter, lean, drop], j) => (
                <span
                  key={j}
                  data-letter
                  className="sand-letter"
                  style={{ "--lean": `${lean}deg`, "--off": `${drop}em` } as React.CSSProperties}
                >
                  {letter}
                </span>
              ))}
            </span>
          ))}
        </h1>
        <p
          data-cine-ui
          data-sand-calm
          className="mt-5 max-w-2xl px-4 text-lg font-semibold tracking-tight text-ink md:mt-7 md:text-xl"
        >
          {t.role}
        </p>
      </div>
      <div
        data-cine-ui
        className="relative z-10 mx-auto flex w-full max-w-[1440px] shrink-0 flex-wrap items-center justify-center gap-3 py-2.5 md:justify-between md:gap-6 md:py-3.5"
      >
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
          <SignatureLink
            label={t.ctaWork}
            kind="work"
            onClick={(e) => scrollTo(e, "work")}
          />
          <a
            ref={contactRef}
            data-magnetic-contact
            href="#contact"
            onClick={(e) => scrollTo(e, "contact")}
            className="materia-button border border-ink/20 text-ink"
          >
            {t.ctaContact}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <span className="hidden items-center gap-2.5 text-sm font-medium text-lead md:flex">
          {t.scroll}
          <ArrowDown size={14} aria-hidden="true" />
        </span>
      </div>
    </section>
  );
}
