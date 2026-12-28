"use client";

import Image from "next/image";
import { useEffect, useRef, type MouseEvent, type PointerEvent } from "react";
import { ChevronsLeftRight } from "lucide-react";
import { useMotionEnabled } from "../../hooks/useMotionEnabled";
import { useLocale } from "../../i18n/LocaleProvider";
import { onFirstSight } from "../../lib/first-sight";

/** The same screen of each version (public/projects): on a large screen the wide one, on a small one the phone. */
const VERSIONS = [
  { name: "Contras 2", file: "passwordmanager" },
  { name: "Contras", file: "passwordmanager-v1" },
];
const SHAPES = [
  { end: "", width: 1440, height: 900, sizes: "(max-width: 899px) 1px, 60vw" },
  { end: "-mobile", width: 585, height: 1266, sizes: "(max-width: 899px) 74vw, 1px" },
];

/** Contras before and after: one version over the other, and a line to drag between them. */
export function Redesign() {
  const { t } = useLocale();
  const moving = useMotionEnabled();
  const boxRef = useRef<HTMLDivElement>(null);
  /** How much of the screen the first version keeps, from 0 to 1. */
  const cut = (share: number) => boxRef.current?.style.setProperty("--cut", `${Math.max(0, Math.min(1, share))}`);

  // It starts as it was, and what it is now comes in.
  useEffect(() => {
    if (!moving || !boxRef.current) return;
    cut(1);
    return onFirstSight(boxRef.current, 0.55, () => cut(0.5));
  }, [moving]);

  const follow = ({ currentTarget, clientX }: MouseEvent) => {
    const { left, width } = currentTarget.getBoundingClientRect();
    cut((clientX - left) / width);
  };
  const hold = ({ currentTarget, pointerId, type }: PointerEvent) => {
    const held = type === "pointerdown";
    if (held) currentTarget.setPointerCapture(pointerId);
    boxRef.current?.toggleAttribute("data-held", held);
  };

  return (
    <section className="case-redesign">
      <div>
        <h2>{t.redesign.title}</h2>
        <p>{t.redesign.text}</p>
      </div>
      <div ref={boxRef} className="versions" dir="ltr">
        <div
          className="versions-screen"
          onClick={follow}
          onPointerDown={hold}
          onPointerMove={(event) => event.currentTarget.hasPointerCapture(event.pointerId) && follow(event)}
          onPointerUp={hold}
          onPointerCancel={hold}
        >
          {VERSIONS.map(({ name, file }) => (
            <div key={file}>
              {SHAPES.map(({ end, ...shape }) => (
                <Image key={end} src={`/projects/${file}${end}.jpg`} alt={name} draggable={false} {...shape} />
              ))}
            </div>
          ))}
          <span className="versions-line">
            <ChevronsLeftRight size={24} aria-hidden="true" />
          </span>
        </div>
        <button type="button" onClick={() => cut(1)}>
          {t.redesign.before}
        </button>
        <button type="button" onClick={() => cut(0)}>
          {t.redesign.now}
        </button>
      </div>
    </section>
  );
}
