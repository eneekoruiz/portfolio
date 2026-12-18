"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { LiveStatus } from "../ui/LiveStatus";
import { useSpringHover } from "../../hooks/useSpringHover";
import { useMotionPolicy } from "../../hooks/useMotionEnabled";
import { useHeroLight } from "../../hooks/useHeroLight";
import { SignatureLink } from "../ui/SignatureLink";
import { KineticText } from "../motion/KineticText";
import { SandField } from "../motion/SandField";
import { triggerTectonicImpact } from "../../lib/tectonic";
import type { Tx, Lang } from "../../types";
import { UI_COPY } from "../../data/interface-translations";
import { useHeroCinematic } from "../../hooks/useHeroCinematic";
import { useHeroCamera } from "../../hooks/useHeroCamera";
import { useTypeProximity } from "../../hooks/useTypeProximity";

/** Invitation to play with the sand; hidden after the first touch. */
const DRAW_HINT: Record<Lang, string> = {
  es: "Dibuja en la arena",
  en: "Draw in the sand",
  eu: "Marraztu hondarrean",
  fr: "Dessinez dans le sable",
  it: "Disegna sulla sabbia",
  de: "Zeichne in den Sand",
  pt: "Desenhe na areia",
  ca: "Dibuixa a la sorra",
  gl: "Debuxa na area",
  ja: "砂に描いてみて",
  zh: "在沙上画画",
  ar: "ارسم على الرمل",
  ru: "Рисуйте на песке",
  ko: "모래 위에 그려 보세요",
  hi: "रेत पर चित्र बनाइए",
  tr: "Kuma çiz",
  nl: "Teken in het zand",
  sv: "Rita i sanden",
  pl: "Rysuj na piasku",
  vi: "Vẽ trên cát",
};

interface HeroProps {
  t: Tx;
  greeting: string;
  reduced: boolean;
  phase: string;
  lang?: Lang;
  /** True once the "Bienvenido" overture has handed over to the hero. */
  cinematicGo?: boolean;
  onIntroComplete: () => void;
}

export function Hero({
  t,
  greeting,
  reduced,
  phase,
  lang = "es",
  cinematicGo = true,
  onIntroComplete,
}: HeroProps) {
  const ui = UI_COPY[lang];
  const { enabled: motion, allowed } = useMotionPolicy();
  const enabled = motion && !reduced;
  const heroRef = useRef<HTMLElement>(null);
  const intro = phase === "overture";
  const canPlay = allowed && !reduced;
  useHeroCinematic(heroRef, intro && canPlay && cinematicGo, onIntroComplete);
  useHeroCamera(heroRef, enabled && !intro);
  useTypeProximity(heroRef, enabled && !intro);
  const [played, setPlayed] = useState(false);
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || !enabled || intro || played) return;
    let travelled = 0;
    let last: [number, number] | null = null;
    const move = (e: PointerEvent) => {
      if (last) travelled += Math.hypot(e.clientX - last[0], e.clientY - last[1]);
      last = [e.clientX, e.clientY];
      if (travelled > 600) setPlayed(true);
    };
    const down = () => setPlayed(true);
    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerdown", down);
    return () => {
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerdown", down);
    };
  }, [enabled, intro, played]);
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
  const enableSensor = useHeroLight(heroRef, enabled);
  const [sensor, setSensor] = useState<"idle" | "enabled" | "unavailable">(
    "idle",
  );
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
      <div
        data-cine-ui
        className="relative z-30 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 border-b border-ink/10 pb-3 md:pb-4 shrink-0"
      >
        <p className="text-xs font-medium tracking-wide text-lead">
          {greeting}
        </p>
        <LiveStatus label={t.status} />
      </div>
      <div className="hero-composition relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center text-center py-2 md:py-3 my-auto">
        <div className="hero-viewport relative z-10 flex flex-col items-center w-full">
          <div data-hero-camera className="hero-camera w-full">
          <div className="hero-stage">
          <h1
            data-sand-name
            dir="ltr"
            className="hero-title m-0 text-[clamp(3.8rem,18.5vw,5.2rem)] md:text-[clamp(5.2rem,21.5vh,18.5rem)] font-black leading-[0.80] tracking-[-0.035em] select-none text-center [overflow-wrap:anywhere] min-w-0"
          >
            <div className="block text-ink">
              <KineticText
                text="Eneko"
                enabled={enabled && !intro}
                entrance={false}
                interactive={true}
                className="inline-block"
              />
            </div>
            <div className="block mt-1 md:mt-2 text-brand">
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

          <div data-cine-ui data-sand-calm className="hero-introduction mt-3 md:mt-5 flex flex-col items-center text-center max-w-xl px-4">
            <span
              className="h-px w-10 bg-brand/50 mb-2.5"
              aria-hidden="true"
            />
            <p className="text-sm md:text-lg font-semibold tracking-tight text-ink">
              {t.role}
            </p>
            <p className="mt-1 text-xs md:text-sm leading-relaxed text-lead max-w-md">
              {t.tagline}
            </p>
          </div>
        </div>
      </div>
      <div
        data-cine-ui
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 md:gap-6 border-t border-ink/15 py-2.5 md:py-3.5 shrink-0"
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
          <SignatureLink label={t.ctaCv} kind="cv" />
          {enabled && (
            <button
              type="button"
              className="hero-sensor materia-button border border-ink/15 text-lead"
              onClick={async () =>
                setSensor((await enableSensor()) ? "enabled" : "unavailable")
              }
            >
              {sensor === "enabled"
                ? ui.tiltEnabled
                : sensor === "unavailable"
                  ? ui.tiltTouch
                  : ui.tiltEnable}
            </button>
          )}
        </div>
        <span className="hidden items-center gap-4 font-mono text-[10px] uppercase tracking-[0.18em] text-lead md:flex">
          {enabled && (
            <span
              className="hero-draw-hint flex items-center gap-2"
              data-hidden={played || undefined}
              aria-hidden="true"
            >
              <span className="hero-draw-dot" />
              {DRAW_HINT[lang] ?? DRAW_HINT.en}
              <span className="opacity-40">·</span>
            </span>
          )}
          {t.scroll}
          <ArrowDown size={14} aria-hidden="true" />
        </span>
      </div>
    </section>
  );
}
