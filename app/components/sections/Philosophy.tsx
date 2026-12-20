"use client";

import { useRef } from "react";
import type { Tx } from "../../types";
import { SectionFrame } from "./SectionFrame";
import { useMateriaSurface } from "../../hooks/useMateriaSurface";
import { useMotionEnabled } from "../../hooks/useMotionEnabled";
import { useSpringTilt } from "../../hooks/useSpringTilt";

interface BentoCardProps {
  item: Tx["vals"][number];
  index: number;
  motion: boolean;
}

function BentoCard({ item, index, motion }: BentoCardProps) {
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
        <span className="philosophy-icon mb-6 flex h-11 w-11 items-center justify-center rounded-[14px] text-brand" aria-hidden="true">
          <Icon size={20} strokeWidth={1.75} />
        </span>
        <h3 className="mb-3 text-xl font-bold leading-tight tracking-[-0.04em] text-ink md:text-2xl">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-lead">{description}</p>
      </div>
    </article>
  );
}

/** Three values, not six: understand first, readable code, care for the user. */
const KEEP = [0, 1, 5];

export function Philosophy({ t }: { t: Tx }) {
  const motion = useMotionEnabled();

  return (
    <SectionFrame id="values" index="04" label={t.valLb} title={t.valH}>
      <span id="philosophy" className="absolute top-0" aria-hidden="true" />

      <div className="relative z-10 grid gap-4 md:grid-cols-3">
        {KEEP.map((i) => t.vals[i]).filter(Boolean).map((item, index) => (
          <BentoCard key={item.t} item={item} index={index} motion={motion} />
        ))}
      </div>
    </SectionFrame>
  );
}
