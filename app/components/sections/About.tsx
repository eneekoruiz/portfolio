"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Tx } from "../../types";
import { useMotionEnabled } from "../../hooks/useMotionEnabled";
import { useSpringHover } from "../../hooks/useSpringHover";
import { useMateriaSurface } from "../../hooks/useMateriaSurface";
import { useSpringTilt } from "../../hooks/useSpringTilt";
import { SectionFrame } from "./SectionFrame";

function ValueCard({ item, index, motion }: { item: Tx["vals"][number]; index: number; motion: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  useMateriaSurface(ref, "#1f4bff", motion, 24);
  useSpringTilt(ref, visualRef, motion);
  const { icon: Icon, t: title, d: description } = item;

  return (
    <article
      ref={ref}
      data-section-reveal
      className={`materia-surface philosophy-card relative flex min-h-40 flex-col overflow-hidden rounded-[24px] border border-ink/15 p-5 md:p-6 ${index === 0 ? "bg-brand/5" : "bg-page/75"}`}
    >
      <div ref={visualRef} data-bento-visual className="relative z-10">
        <div className="mb-3 flex items-center gap-3">
          <span className="philosophy-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] text-brand" aria-hidden="true">
            <Icon size={19} strokeWidth={1.75} />
          </span>
          <h3 className="min-w-0 text-xl font-bold leading-tight tracking-[-0.04em] text-ink md:text-[1.4rem]">
            {title}
          </h3>
        </div>
        <p className="text-sm leading-relaxed text-lead">{description}</p>
      </div>
    </article>
  );
}

/** Three values, not six: understand first, readable code, care for the user. */
const KEEP = [0, 1, 5];

/**
 * "Sobre mí" and "Más allá del código" were two sections saying the same
 * thing twice (a manifesto of short claims, then the values). One section
 * now: the three values and the way to the CV.
 */
export function About({ t }: { t: Tx }) {
  const motion = useMotionEnabled();
  const linkRef = useSpringHover<HTMLAnchorElement>(motion);

  return (
    <SectionFrame id="about" title={t.valH} gesture="type" accent="mono">
      {/* Old links to the values section land here. */}
      <span id="values" className="absolute top-0" aria-hidden="true" />
      <span id="philosophy" className="absolute top-0" aria-hidden="true" />

      <div className="relative z-10 grid gap-4 md:grid-cols-3">
        {KEEP.map((i) => t.vals[i]).filter(Boolean).map((item, index) => (
          <ValueCard key={item.t} item={item} index={index} motion={motion} />
        ))}
      </div>
      <Link
        ref={linkRef}
        href="/curriculum"
        data-section-reveal
        className="about-cv materia-button relative z-10 mt-8 inline-flex border border-ink/20 bg-page/90 text-ink"
      >
        {t.ctaCv}
        <ArrowUpRight size={16} aria-hidden="true" />
      </Link>
    </SectionFrame>
  );
}
