"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useSpringHover } from "../../hooks/useSpringHover";
import { useMotionPolicy } from "../../hooks/useMotionEnabled";
import { useHeroLight } from "../../hooks/useHeroLight";
import { SignatureLink } from "../ui/SignatureLink";
import { KineticText } from "../motion/KineticText";
import { SandField } from "../motion/SandField";
import { triggerTectonicImpact } from "../../lib/tectonic";
import type { Tx, Lang } from "../../types";
import { useHeroCinematic } from "../../hooks/useHeroCinematic";
import { useHeroCamera } from "../../hooks/useHeroCamera";
import { useTypeProximity } from "../../hooks/useTypeProximity";
import { useNameFit } from "../../hooks/useNameFit";
import { useTypeMorph } from "../../hooks/useTypeMorph";

interface HeroProps {
  t: Tx;
  /** Kept for callers; the hero no longer prints it. */
  greeting?: string;
  reduced: boolean;
  phase: string;
  lang?: Lang;
  /** True once the "Bienvenido" overture has handed over to the hero. */
  cinematicGo?: boolean;
  onIntroComplete: () => void;
}

export function Hero({
  t,
  reduced,
  phase,
  lang = "es",
  cinematicGo = true,
  onIntroComplete,
}: HeroProps) {
  const { enabled: motion, allowed } = useMotionPolicy();
  const enabled = motion && !reduced;
  const heroRef = useRef<HTMLElement>(null);
  const intro = phase === "overture";
  const canPlay = allowed && !reduced;
  useHeroCinematic(heroRef, intro && canPlay && cinematicGo, onIntroComplete);
  useHeroCamera(heroRef, enabled && !intro);
  useTypeProximity(heroRef, enabled && !intro);
  // The name lies engraved in the sand under the overture, ready for the crane.
  useEffect(() => {
    if (!intro || !canPlay) return;
    const engrave = (detail: {
      depth: number;
      calm: boolean;
      shadow: number;
      instant?: boolean;
    }) => {
      window.dispatchEvent(new CustomEvent("sand-name", { detail }));
    };
    engrave({ depth: 1, calm: false, shadow: 0, instant: true });
    // Skipping the overture never starts the hero shot: fill the mould in.
    return () => engrave({ depth: 0, calm: true, shadow: 1 });
  }, [intro, canPlay]);
  // Without motion there is nothing to play: reveal the hero straight away.
  useEffect(() => {
    if (intro && !canPlay) onIntroComplete();
  }, [intro, canPlay, onIntroComplete]);
  useHeroLight(heroRef, enabled);
  const titleRef = useRef<HTMLHeadingElement>(null);
  useNameFit(titleRef);
  useTypeMorph(titleRef, enabled && !intro);
  // Each letter the pointer reaches presses a soft ring into the sand at its
  // foot, so the name and the ground feel like one material.
  const lastLetter = useRef<Element | null>(null);
  const touchLetter = (event: React.PointerEvent<HTMLHeadingElement>) => {
    if (!enabled || intro || event.pointerType === "touch") return;
    const letter = (event.target as Element).closest("[data-kinetic-char]");
    if (!letter || letter === lastLetter.current) return;
    lastLetter.current = letter;
    const box = letter.getBoundingClientRect();
    triggerTectonicImpact(box.left + box.width / 2, box.bottom - box.height * 0.12, 0.28);
  };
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
      <div data-hero-ground className="hero-ground" aria-hidden="true">
        <SandField stageRef={heroRef} enabled={enabled} />
      </div>
      <div className="hero-light" aria-hidden="true" />
      <div className="hero-composition relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center text-center py-2 md:py-3 my-auto">
        <div className="hero-viewport relative z-10 flex flex-col items-center w-full">
          <div data-hero-camera className="hero-camera w-full">
          <div className="hero-stage">
          <h1
            ref={titleRef}
            onPointerMove={touchLetter}
            onPointerLeave={() => {
              lastLetter.current = null;
            }}
            data-sand-name
            dir="ltr"
            className="hero-title m-0 text-ink text-[clamp(4.4rem,25vw,8rem)] md:text-[clamp(5.6rem,27vh,21rem)] font-black uppercase leading-[0.82] tracking-[-0.02em] select-none text-center min-w-0"
          >
            <div className="block">
              <KineticText
                text="Eneko"
                enabled={enabled && !intro}
                entrance={false}
                interactive={true}
                className="inline-block"
              />
            </div>
            <div className="block">
              <KineticText
                text="Ruiz."
                enabled={enabled && !intro}
                entrance={false}
                interactive={true}
                className="inline-block"
              />
            </div>
          </h1>
          </div>
          </div>

          <div data-cine-ui data-sand-calm className="hero-introduction mt-4 md:mt-6 flex flex-col items-center text-center max-w-2xl px-4">
            {/* Each half of the role stays whole, so a line never starts with
                the separator. */}
            <p className="text-base md:text-lg font-semibold tracking-tight text-ink">
              {t.role.split(" · ").map((part, i, all) => (
                <span key={part} className="inline-block">
                  {part}
                  {i < all.length - 1 && <span aria-hidden="true">&nbsp;·&nbsp;</span>}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
      <div
        data-cine-ui
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 md:gap-6 py-2.5 md:py-3.5 shrink-0"
      >
        <div className="flex flex-wrap items-center gap-2 md:gap-3">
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
