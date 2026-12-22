"use client";

import { useEffect, useRef, type RefObject } from "react";
import { SandStage, setHeroStage } from "../../lib/sand/stage";

/** The letters a title is made of, in reading order. */
export const titleLetters = (title: HTMLElement) =>
  Array.from(title.querySelectorAll<HTMLElement>("[data-letter]"));

interface SandFieldProps {
  /** The hero: the box the sand covers. */
  stageRef: RefObject<HTMLElement | null>;
  titleRef: RefObject<HTMLElement | null>;
  /** When false the sand is one still picture and ignores the visitor. */
  enabled: boolean;
  /** The name stands on it. While the opening plays, the film decides. */
  standing: boolean;
}

/**
 * The hero's ground: a bed of sand with the name standing on it as blocks of
 * sandstone (lib/sand/stage).
 */
export function SandField({ stageRef, titleRef, enabled, standing }: SandFieldProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const sandRef = useRef<SandStage | null>(null);
  // Motion turns off and on during the page's life. The stage reads it live:
  // starting over would mean compiling its shader again.
  const enabledRef = useRef(enabled);

  useEffect(() => {
    enabledRef.current = enabled;
    sandRef.current?.wake();
  }, [enabled]);

  useEffect(() => {
    const host = hostRef.current;
    const stage = stageRef.current;
    if (!host || !stage) return;
    const sand = new SandStage({
      stage,
      host,
      moving: () => enabledRef.current,
      ambient: true,
    });
    sandRef.current = sand;
    setHeroStage(sand);
    // The name changed size (useNameFit).
    const refit = () => void sand.refresh();
    window.addEventListener("sand-glyphs", refit);
    return () => {
      window.removeEventListener("sand-glyphs", refit);
      setHeroStage(null);
      sandRef.current = null;
      sand.destroy();
    };
  }, [stageRef]);

  useEffect(() => {
    const sand = sandRef.current;
    const title = titleRef.current;
    if (!standing || !sand || !title) return;
    if (sand.title?.plane !== title) void sand.setTitle(title, titleLetters(title));
    sand.wake();
  }, [standing, titleRef]);

  return <div ref={hostRef} className="hero-ground" data-hero-ground aria-hidden="true" />;
}
