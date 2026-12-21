"use client";

import { useRef, type CSSProperties } from "react";
import { SKILLS, type SkillCategory } from "../../lib/constants";
import type { Lang, Tx } from "../../types";
import { SectionFrame } from "./SectionFrame";
import { useMateriaSurface } from "../../hooks/useMateriaSurface";
import { useMotionEnabled } from "../../hooks/useMotionEnabled";

/**
 * The stack used most, as the CV lists it. Those chips lead each card and
 * read stronger; the rest follow, smaller, so nothing is hidden.
 */
const CORE = new Set([
  "TypeScript", "React", "Next.js", "Node.js", "Express", "PostgreSQL", "Prisma",
  "Supabase", "Firebase", "Tailwind", "GitHub Actions", "Vitest", "Playwright", "Vercel",
]);

/**
 * A card of technologies, laid out flat so every name reads at a glance.
 * (It used to spin them on a 3D ring: pretty with five, unreadable with
 * fifteen, and a ticker running for every card on screen.)
 */
function SkillCard({
  category,
  label,
  motion,
}: {
  category: SkillCategory;
  label: string;
  motion: boolean;
}) {
  const cardRef = useRef<HTMLElement>(null);
  useMateriaSurface(cardRef, category.c, motion, 32);
  const core = category.techs.filter((tech) => CORE.has(tech));
  const rest = category.techs.filter((tech) => !CORE.has(tech));

  return (
    <article
      ref={cardRef}
      data-section-reveal
      data-skill-card
      className="materia-surface skill-orbit-card relative overflow-hidden rounded-[24px] border p-5 md:p-6"
      style={{ "--surface-color": category.c } as CSSProperties}
    >
      <header className="skill-orbit-header relative z-10 flex items-center">
        <span
          className="skill-orbit-icon flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px]"
          aria-hidden="true"
        >
          <category.I size={22} />
        </span>
        <h3 className="font-black uppercase tracking-tight text-ink">
          {label}
        </h3>
      </header>
      <ul aria-label={label} className="skill-chips relative z-10 mt-4 flex flex-wrap gap-2">
        {[...core, ...rest].map((tech, i) => (
          <li
            key={tech}
            data-orbit-pill
            data-core={CORE.has(tech) ? "true" : undefined}
            className="skill-orbit-pill"
            style={{ "--i": i } as CSSProperties}
          >
            {tech}
          </li>
        ))}
      </ul>
    </article>
  );
}

/**
 * Four cards, not five: the databases join the backend (that is where they
 * are used), so the section reads at a glance. Frontend comes first and the
 * stack used most leads every card; nothing is hidden. Each card keeps the
 * label of its original category, already translated in t.skCats.
 */
const [BACKEND, FRONTEND, SYSTEMS, DATABASES, AI] = SKILLS;
const MAIN_BACKEND = ["Node.js", "Express", "PostgreSQL", "Prisma", "Supabase", "Firebase"];
const GROUPS: { category: SkillCategory; labelIndex: number }[] = [
  { category: FRONTEND, labelIndex: 1 },
  {
    category: {
      ...BACKEND,
      techs: [
        ...MAIN_BACKEND,
        ...[...BACKEND.techs, ...DATABASES.techs].filter((x) => !MAIN_BACKEND.includes(x)),
      ],
    },
    labelIndex: 0,
  },
  { category: SYSTEMS, labelIndex: 2 },
  { category: AI, labelIndex: 4 },
];

export function Skills({ t }: { t: Tx; lang?: Lang }) {
  const motion = useMotionEnabled();
  return (
    <SectionFrame id="skills" index="03" label={t.skLb} title={t.skH}>
      <div className="skills-grid grid">
        {GROUPS.map(({ category, labelIndex }) => (
          <SkillCard
            key={category.g}
            category={category}
            label={t.skCats[labelIndex] ?? category.g}
            motion={motion}
          />
        ))}
      </div>
    </SectionFrame>
  );
}
