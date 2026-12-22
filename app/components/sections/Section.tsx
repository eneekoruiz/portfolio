"use client";

import type { ReactNode } from "react";
import { useMotionEnabled } from "../../hooks/useMotionEnabled";
import { useLocale } from "../../i18n/LocaleProvider";
import type { Gesture } from "../../lib/title-gestures";
import { SectionTitle } from "../motion/SectionTitle";

/** A section of the page: its title, with its own way of coming in, and what it holds. */
export function Section({
  id,
  gesture,
  accent,
  children,
}: {
  id: "github" | "experience" | "about" | "skills";
  gesture: Gesture;
  accent?: "stone" | "mono";
  children: ReactNode;
}) {
  const { t } = useLocale();
  const motion = useMotionEnabled();
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <SectionTitle id={`${id}-title`} text={t.titles[id]} gesture={gesture} accent={accent} motion={motion} />
      {children}
    </section>
  );
}
