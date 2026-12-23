"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { onFirstSight } from "../../lib/first-sight";
import { GESTURES, type Gesture } from "../../lib/title-gestures";
import { plainTitle } from "../../lib/titles";
import { TitleWords } from "./TitleWords";

/**
 * The title of a section: the serif italic with one word in another face
 * (lib/titles). It makes its entrance once, the first time it is on screen.
 */
export function SectionTitle({
  id,
  text,
  gesture,
  accent = "stone",
  motion,
}: {
  id: string;
  text: string;
  gesture: Gesture;
  /** The face of the word that carries the weight. */
  accent?: "stone" | "mono";
  motion: boolean;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const title = ref.current;
    if (!title || !motion || title.dataset.seen) return;
    const letters = Array.from(title.querySelectorAll<HTMLElement>("[data-letter]"));
    // Hidden from here until its entrance (CSS). Without a script it shows.
    title.dataset.waiting = "";
    let tl: gsap.core.Timeline | null = null;
    const stop = onFirstSight(title, 0.9, () => {
      title.dataset.seen = "";
      // Read every letter before writing to any: GSAP reads each one as it
      // reaches it, and after a write that restyles the title every time.
      for (const letter of letters) gsap.getProperty(letter, "x");
      tl = gsap.timeline({
        onComplete: () => void gsap.set(letters, { clearProps: "all" }),
      });
      GESTURES[gesture](letters, tl);
      delete title.dataset.waiting;
    });
    return () => {
      stop();
      delete title.dataset.waiting;
      tl?.progress(1).kill();
    };
  }, [motion, gesture, text]);

  return (
    <h2 ref={ref} id={id} className="section-title" data-accent-face={accent} aria-label={plainTitle(text)}>
      <span aria-hidden="true">
        <TitleWords text={text} />
      </span>
    </h2>
  );
}
