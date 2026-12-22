"use client";

import { useEffect, type RefObject } from "react";

/**
 * Marks a floating bar with `data-away` while the page goes down, so it is
 * never on top of what is being read; going up a little brings it back.
 */
export function useAwayOnScroll(barRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const now = Math.max(0, scrollY);
      if (Math.abs(now - last) < 6) return;
      barRef.current?.toggleAttribute("data-away", now > last && now > innerHeight * 0.4);
      last = now;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [barRef]);
}
