"use client";

import { useRef, type CSSProperties } from "react";
import { SKILLS, type SkillArea } from "../../data/skills";
import { useMotionPolicy } from "../../hooks/useMotionEnabled";
import { useOrbit } from "../../hooks/useOrbit";
import { useLocale } from "../../i18n/LocaleProvider";
import { Section } from "./Section";

/** An area: what I work with most turns on a ring, the rest lies underneath. */
function SkillCard({ label, icon: Icon, tone, main, more }: SkillArea) {
  const { t } = useLocale();
  const { allowed, enabled } = useMotionPolicy();
  const ring = useRef<HTMLUListElement>(null);
  useOrbit(ring, allowed, enabled);
  const area = t.skills.areas[label];
  return (
    <article className="skill-card" data-rise style={{ "--tone": tone } as CSSProperties}>
      <h3>
        <span aria-hidden="true">
          <Icon size={22} />
        </span>
        {area}
      </h3>
      <ul
        ref={ring}
        className="skill-ring"
        data-orbit={allowed ? "" : undefined}
        dir="ltr"
        aria-label={area}
        aria-describedby={allowed ? "ring-hint" : undefined}
        tabIndex={allowed ? 0 : undefined}
      >
        {main.map((name, i) => (
          <li key={name} style={{ "--a": `${((i / main.length) * 360).toFixed(1)}deg` } as CSSProperties}>
            {name}
          </li>
        ))}
      </ul>
      {more.length > 0 && (
        <ul className="skill-more" dir="ltr">
          {more.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      )}
    </article>
  );
}

export function Skills() {
  const { t } = useLocale();
  return (
    <Section id="skills" gesture="flip">
      <p id="ring-hint" hidden>
        {t.skills.hint}
      </p>
      <div className="skills">
        {SKILLS.map((area) => (
          <SkillCard key={area.label} {...area} />
        ))}
      </div>
    </Section>
  );
}
