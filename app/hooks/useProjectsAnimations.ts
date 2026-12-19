"use client";
import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePreferredMotion } from "./usePreferredMotion";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

interface Props {
  sectionRef: RefObject<HTMLElement | null>;
  load: boolean;
  expandedIdx: number | null;
  motionEnabled: boolean;
}

export function useProjectsAnimations({
  sectionRef,
  load,
  expandedIdx,
  motionEnabled,
}: Props) {
  const reduced = usePreferredMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (
      !section ||
      load ||
      !motionEnabled ||
      reduced ||
      matchMedia("(pointer: coarse)").matches
    )
      return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".work-row-anim",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.035,
          ease: "expo.out",
          scrollTrigger: {
            trigger: ".projects-list",
            start: "top 96%",
            once: true,
          },
          onComplete() {
            gsap.set(".work-row-anim", { clearProps: "transform,opacity" });
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, [sectionRef, load, motionEnabled, reduced]);

  // A card opening or closing changes the height of everything below it:
  // re-measure the triggers, and keep the reader exactly where they were.
  // Nothing above the card changes size, so the old scroll offset is still
  // the right one even if the refresh let the browser move it.
  useEffect(() => {
    const timer = setTimeout(() => {
      const y = window.scrollY;
      ScrollTrigger.refresh();
      if (Math.abs(window.scrollY - y) > 2)
        window.scrollTo({ top: y, left: 0, behavior: "instant" });
    }, 320);
    return () => clearTimeout(timer);
  }, [expandedIdx]);
}
