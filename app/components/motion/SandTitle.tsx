"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { useMotionPolicy } from "../../hooks/useMotionEnabled";
import { beforehand } from "../../lib/first-sight";
import { sandTitle } from "../../lib/sand/title";
import { plainTitle, stoneWidth, titleWords } from "../../lib/titles";
import { useIntro } from "../IntroProvider";
import { titleLetters } from "./SandField";
import { TitleWords } from "./TitleWords";

/**
 * A title on the sand (lib/sand/title): "mis PROYECTOS" stands on it in
 * stone, almost as wide as the screen, with the words around it small beside
 * it.
 */
export function SandTitle({
  text,
  id,
  className = "",
}: {
  text: string;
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

  const { playing } = useIntro();
  useEffect(() => {
    const root = rootRef.current;
    const host = hostRef.current;
    const title = titleRef.current;
    if (!root || !host || !title) return;
    // Out of sight until its entrance.
    title.toggleAttribute("data-waiting", allowed);
    // The opening covers the page and needs the whole machine for itself.
    if (playing) return;
    let leave: (() => void) | undefined;
    const cancel = beforehand(root, () => {
      leave = sandTitle({
        root,
        host,
        title,
        letters: titleLetters(title),
        animate: allowed,
        moving: () => enabledRef.current,
      });
    });
    return () => {
      cancel();
      leave?.();
    };
  }, [allowed, playing, text]);

  const words = titleWords(text);
  const big = words.filter(({ accent }) => accent);
  const first = Math.max(0, words.findIndex(({ accent }) => accent));
  const parts = big.length
    ? { before: words.slice(0, first), big, after: words.slice(first + big.length) }
    : { before: [], big: words, after: [] };

  return (
    <div ref={rootRef} className={`sand-title ${className}`}>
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
