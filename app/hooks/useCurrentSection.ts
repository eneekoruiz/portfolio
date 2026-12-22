"use client";

import { useEffect, useState } from "react";
import { SECTIONS, type SectionId } from "../data/sections";

/** The section that crosses a line a quarter of the way down the screen. */
export function useCurrentSection(): SectionId {
  const [current, setCurrent] = useState<SectionId>("hero");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find(({ isIntersecting }) => isIntersecting);
        // The GitHub list belongs to the work, in the menus and in life.
        if (entry) setCurrent(entry.target.id === "github" ? "work" : (entry.target.id as SectionId));
      },
      { rootMargin: "-25% 0px -74% 0px" },
    );
    for (const id of [...SECTIONS, "github"]) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);
  return current;
}
