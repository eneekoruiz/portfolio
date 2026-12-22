"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { useMotionPolicy } from "../../hooks/useMotionEnabled";
import { sandTitle } from "../../lib/sand/title";
import { plainTitle, stoneWidth, titleWords } from "../../lib/titles";
import { titleLetters } from "./SandField";
import { TitleWords } from "./TitleWords";

/**
 * A title on the sand (lib/sand/title): "mis PROYECTOS" stands on it in
 * stone, almost as wide as the screen, with the words around it small beside
 * it; "Hablemos" is written in it with a finger.
 */
export function SandTitle({
  text,
  kind,
  id,
  className = "",
}: {
  text: string;
  kind: "stone" | "written";
  id?: string;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const { allowed, enabled } = useMotionPolicy();
  const enabledRef = useRef(enabled);
  useEffect(() => {
    enabledRef.current = enabled;
  }, [enabled]);

  useEffect(() => {
    const root = rootRef.current;
    const host = hostRef.current;
    const title = titleRef.current;
    if (!root || !host || !title) return;
    return sandTitle({
      root,
      host,
      title,
      letters: titleLetters(title),
      kind,
      animate: allowed,
      moving: () => enabledRef.current,
    });
  }, [kind, allowed, text]);

  const words = titleWords(text);
  const big = words.filter(({ accent }) => accent);
  const first = Math.max(0, words.findIndex(({ accent }) => accent));
  const parts = big.length
    ? { before: words.slice(0, first), big, after: words.slice(first + big.length) }
    : { before: [], big: words, after: [] };

  return (
    <div ref={rootRef} className={`sand-title ${className}`} data-kind={kind}>
      <div ref={hostRef} className="sand-still" aria-hidden="true" />
      <h2
        ref={titleRef}
        id={id}
        className="sand-title-text"
        aria-label={plainTitle(text)}
        style={{ "--wide": stoneWidth(parts.big).toFixed(2) } as CSSProperties}
      >
        {parts.before.length > 0 && (
          <span className="sand-title-before" aria-hidden="true">
            <TitleWords words={parts.before} />
          </span>
        )}
        <span className="sand-title-big" aria-hidden="true">
          <TitleWords words={parts.big} />
        </span>
        {parts.after.length > 0 && (
          <span className="sand-title-after" aria-hidden="true">
            <TitleWords words={parts.after} />
          </span>
        )}
      </h2>
    </div>
  );
}
