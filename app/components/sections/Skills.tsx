"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { SKILLS, type SkillCategory } from "../../lib/constants";
import type { Lang, Tx } from "../../types";
import { SectionFrame } from "./SectionFrame";
import { useMateriaSurface } from "../../hooks/useMateriaSurface";
import { useMotionPolicy } from "../../hooks/useMotionEnabled";
import { SpringValue } from "../../lib/spring";

/**
 * The stack used most, as the CV lists it. Those lead each card.
 */
const CORE = new Set([
  "TypeScript", "React", "Next.js", "Node.js", "Express", "PostgreSQL", "Prisma",
  "Supabase", "Firebase", "Tailwind", "GitHub Actions", "Vitest", "Playwright", "Vercel",
]);

/** A ring reads with about six names; past that the back ones crowd the front. */
const RING_MAX = 6;

/**
 * A card of technologies: the main ones turn on a slow 3D ring (drag it,
 * scroll on it or use the arrow keys), the rest sit still underneath so
 * every name can be read at a glance.
 */
function SkillOrbit({
  category,
  label,
  motion,
  running,
}: {
  category: SkillCategory;
  label: string;
  /** Motion is allowed at all: the ring is laid out (fixed height). */
  motion: boolean;
  /** Motion is on right now (not paused by a dialog or a hidden tab). */
  running: boolean;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const orbitRef = useRef<HTMLUListElement>(null);
  const runningRef = useRef(running);
  const wakeRef = useRef<() => void>(() => {});
  useMateriaSurface(cardRef, category.c, running, 32);
  // A dialog or a hidden tab only pauses the ring: tearing it down changed
  // the card's height (172px ring ↔ wrapped pills) and shifted the page
  // under the dialog.
  useEffect(() => {
    runningRef.current = running;
    wakeRef.current();
  }, [running]);
  const ordered = [
    ...category.techs.filter((tech) => CORE.has(tech)),
    ...category.techs.filter((tech) => !CORE.has(tech)),
  ];
  // One name left alone underneath looks like a leftover: ring it too.
  const ringSize = ordered.length <= RING_MAX + 1 ? ordered.length : RING_MAX;
  const ring = ordered.slice(0, ringSize);
  const rest = ordered.slice(ringSize);

  useEffect(() => {
    const orbit = orbitRef.current;
    if (!orbit || !motion) return;
    const items = Array.from(
      orbit.querySelectorAll<HTMLElement>("[data-orbit-pill]"),
    );
    const angle = new SpringValue(0, 110, 19);
    let visible = false,
      focused = false,
      dragging = false;
    let pointerId = -1,
      startX = 0,
      startAngle = 0;
    let lastX = 0,
      lastTime = 0,
      releaseVelocity = 0;
    const pitch = new SpringValue(0, 100, 18);
    const displacements = items.map(() => ({
      x: new SpringValue(0, 190, 19),
      y: new SpringValue(0, 165, 18),
      z: new SpringValue(0, 155, 19),
    }));
    let disposed = false;
    const written = items.map(() => ({ transform: "", light: "", opacity: "", z: "" }));
    let pointerX = 0,
      pointerY = 0,
      interacting = false;
    let radius = 100;
    let radiusY = 50;
    const resize = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      radius = Math.min(170, width * 0.36, Math.max(70, (width - 130) / 2));
      radiusY = Math.min(58, Math.max(46, width * 0.13));
      wake();
    });
    const draw = (dt = 0) => {
      if (disposed) return true;
      let settled = true;
      for (let i = 0; i < items.length; i++) {
        const theta = (i * Math.PI * 2) / items.length + angle.value;
        const depth = (Math.cos(theta) + 1) / 2;
        const x = Math.sin(theta) * radius;
        // A tilted ring seen from above: the front name sits low and large,
        // the far ones high and faint, so they rarely cover each other.
        const y = Math.cos(theta) * radiusY + pitch.value * 6;
        const dx = x - pointerX,
          dy = y - pointerY;
        const distance = Math.sqrt(dx * dx + dy * dy + 400);
        const influence =
          interacting && !dragging
            ? Math.exp(-(dx * dx + dy * dy) / 6200) * depth
            : 0;
        const displacement = displacements[i];
        displacement.x.target = (dx / distance) * influence * 18;
        displacement.y.target = (dy / distance) * influence * 14;
        displacement.z.target = influence * 18;
        const ox = displacement.x.step(dt),
          oy = displacement.y.step(dt),
          oz = displacement.z.step(dt);
        const moving =
          !displacement.x.settled ||
          !displacement.y.settled ||
          !displacement.z.settled;
        if (moving) settled = false;
        const zPos = (depth - 0.5) * 80 + oz;
        // Write only what changed: every style write costs a style recalc,
        // and this runs for every pill on every frame of the rotation.
        // Opacity is quantised, z-index only flips when the order changes.
        const last = written[i];
        const style = items[i].style;
        // Depth is projected by hand into a 2D transform: a 3D transform
        // promotes every pill to its own compositor layer even while the
        // orbit is off screen and idle, which blew the layer budget.
        const persp = 900 / (900 - zPos);
        const s = (0.78 + depth * 0.26) * persp;
        const squash = Math.cos((Math.sin(theta) * 12 * Math.PI) / 180);
        const transform = `translate(-50%,-50%) translate(${((x + ox) * persp).toFixed(1)}px,${((y + oy) * persp).toFixed(1)}px) scale(${(s * squash).toFixed(3)},${s.toFixed(3)})`;
        if (transform !== last.transform) style.transform = last.transform = transform;
        const light = (oz / 18).toFixed(2);
        if (light !== last.light) style.setProperty("--pill-light", (last.light = light));
        const opacity = (0.5 + depth * 0.5).toFixed(2);
        if (opacity !== last.opacity) style.opacity = last.opacity = opacity;
        const z = String(Math.round(depth * 10));
        if (z !== last.z) style.zIndex = last.z = z;
      }
      return settled;
    };
    // The idle spin is slow (≈5°/s): drawn at 30 fps it looks the same and
    // halves the style work. Touch, drag and hover run at full rate.
    let carry = 0;
    const tick = (_time: number, delta: number) => {
      if (disposed) return;
      const idleSpin = !focused && !dragging && !interacting;
      if (idleSpin && carry + delta < 30) {
        carry += delta;
        return;
      }
      const dt = (delta + carry) / 1000;
      carry = 0;
      const rotating = !focused && !dragging;
      if (rotating) {
        const advance = Math.min(dt, 0.08);
        angle.target += advance * 0.09;
      }
      angle.step(dt);
      pitch.target = Math.max(-1, Math.min(1, angle.velocity * 0.15));
      pitch.step(dt);
      const settled = draw(dt);
      if (!rotating && angle.settled && pitch.settled && settled)
        gsap.ticker.remove(tick);
    };
    function wake() {
      if (disposed) return;
      if (visible && runningRef.current && document.visibilityState === "visible") {
        // One layer per pill for as long as the orbit turns, set once
        // (toggling will-change per frame rebuilt the layers every frame).
        for (const item of items) item.style.willChange = "transform";
        gsap.ticker.add(tick);
      } else {
        gsap.ticker.remove(tick);
        for (const item of items) item.style.willChange = "";
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) cancel();
      wake();
    });
    const enter = () => {
      wake();
    };
    const leave = () => {
      interacting = false;
      wake();
    };
    const focus = () => {
      focused = true;
      wake();
    };
    const blur = (event: FocusEvent) => {
      if (
        event.relatedTarget instanceof Node &&
        orbit.contains(event.relatedTarget)
      )
        return;
      focused = false;
      wake();
    };
    const down = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0) return;
      dragging = true;
      pointerId = event.pointerId;
      startX = event.clientX;
      startAngle = angle.target;
      lastX = startX;
      lastTime = event.timeStamp;
      releaseVelocity = 0;
      orbit.setPointerCapture(pointerId);
      wake();
    };
    const move = (event: PointerEvent) => {
      if (!dragging && event.pointerType !== "touch") {
        const rect = orbit.getBoundingClientRect();
        pointerX = event.clientX - rect.left - rect.width / 2;
        pointerY = event.clientY - rect.top - rect.height / 2;
        interacting = true;
        wake();
      }
      if (!dragging || event.pointerId !== pointerId) return;
      angle.target = startAngle + (event.clientX - startX) * 0.015;
      const dt = (event.timeStamp - lastTime) / 1000;
      if (dt > 0)
        releaseVelocity = Math.max(
          -8,
          Math.min(8, ((event.clientX - lastX) * 0.015) / dt),
        );
      lastX = event.clientX;
      lastTime = event.timeStamp;
      wake();
    };
    const release = (event: PointerEvent) => {
      if (event.type !== "pointerup") interacting = false;
      if (!dragging) return;
      if (event.type === "pointerup")
        angle.target +=
          releaseVelocity *
          Math.exp(-Math.max(0, event.timeStamp - lastTime) / 100) *
          0.35;
      dragging = false;
      if (pointerId >= 0 && orbit.hasPointerCapture(pointerId)) {
        try {
          orbit.releasePointerCapture(pointerId);
        } catch {}
      }
      pointerId = -1;
      wake();
    };
    const cancel = () => {
      if (disposed) return;
      dragging = interacting = false;
      releaseVelocity = 0;
      if (pointerId >= 0 && orbit.hasPointerCapture(pointerId))
        orbit.releasePointerCapture(pointerId);
      pointerId = -1;
      angle.snap(angle.value);
      pitch.snap(0);
      for (const displacement of displacements) {
        displacement.x.snap(0);
        displacement.y.snap(0);
        displacement.z.snap(0);
      }
      draw();
      wake();
    };
    const wheel = (event: WheelEvent) => {
      if (event.ctrlKey || dragging) return;
      const unit =
        event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
            ? orbit.clientHeight
            : 1;
      const delta =
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
          ? event.deltaX
          : event.deltaY;
      angle.target += Math.max(-240, Math.min(240, delta * unit)) * 0.0015;
      wake();
    };
    const key = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      angle.target +=
        ((event.key === "ArrowRight" ? 1 : -1) * Math.PI * 2) / items.length;
      wake();
    };
    orbit.dataset.orbitActive = "true";
    resize.observe(orbit);
    observer.observe(orbit);
    orbit.addEventListener("pointerenter", enter);
    orbit.addEventListener("pointerleave", leave);
    orbit.addEventListener("pointerdown", down);
    orbit.addEventListener("wheel", wheel, { passive: true });
    orbit.addEventListener("keydown", key);
    orbit.addEventListener("pointermove", move);
    orbit.addEventListener("pointerup", release);
    orbit.addEventListener("pointercancel", release);
    orbit.addEventListener("lostpointercapture", release);
    orbit.addEventListener("focusin", focus);
    orbit.addEventListener("focusout", blur);
    document.addEventListener("visibilitychange", wake);
    window.addEventListener("blur", cancel);
    draw();
    wakeRef.current = wake;
    return () => {
      wakeRef.current = () => {};
      disposed = true;
      observer.disconnect();
      resize.disconnect();
      gsap.ticker.remove(tick);
      orbit.removeAttribute("data-orbit-active");
      for (const item of items) item.removeAttribute("style");
      orbit.removeEventListener("pointerenter", enter);
      orbit.removeEventListener("pointerleave", leave);
      orbit.removeEventListener("pointerdown", down);
      orbit.removeEventListener("wheel", wheel);
      orbit.removeEventListener("keydown", key);
      orbit.removeEventListener("pointermove", move);
      orbit.removeEventListener("pointerup", release);
      orbit.removeEventListener("pointercancel", release);
      orbit.removeEventListener("lostpointercapture", release);
      orbit.removeEventListener("focusin", focus);
      orbit.removeEventListener("focusout", blur);
      document.removeEventListener("visibilitychange", wake);
      window.removeEventListener("blur", cancel);
      if (pointerId >= 0 && orbit.hasPointerCapture(pointerId))
        orbit.releasePointerCapture(pointerId);
    };
  }, [motion, ring.length]);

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
      <ul
        ref={orbitRef}
        tabIndex={motion ? 0 : undefined}
        aria-label={label}
        className="skill-orbit relative z-10 flex flex-wrap content-center justify-center gap-2 rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
      >
        {ring.map((tech) => (
          <li
            key={tech}
            data-orbit-pill
            data-core={CORE.has(tech) ? "true" : undefined}
            className="skill-orbit-pill"
          >
            {tech}
          </li>
        ))}
      </ul>
      {rest.length > 0 && (
        <ul className="skill-chips skill-rest relative z-10 flex flex-wrap gap-1.5">
          {rest.map((tech) => (
            <li key={tech} className="skill-orbit-pill skill-rest-pill">
              {tech}
            </li>
          ))}
        </ul>
      )}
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
  const { allowed, enabled } = useMotionPolicy();
  return (
    <SectionFrame id="skills" index="03" label={t.skLb} title={t.skH}>
      <div className="skills-grid grid">
        {GROUPS.map(({ category, labelIndex }) => (
          <SkillOrbit
            key={category.g}
            category={category}
            label={t.skCats[labelIndex] ?? category.g}
            motion={allowed}
            running={enabled}
          />
        ))}
      </div>
    </SectionFrame>
  );
}
