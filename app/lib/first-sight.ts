/**
 * Calls `seen` once, the first time the top of `el` climbs past `line` (a
 * share of the screen, from the top). What is already above it counts.
 */
export function onFirstSight(el: Element, line: number, seen: () => void): () => void {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
      observer.disconnect();
      seen();
    },
    { rootMargin: `0px 0px -${Math.round((1 - line) * 100)}% 0px` },
  );
  observer.observe(el);
  return () => observer.disconnect();
}
