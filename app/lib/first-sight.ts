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

/**
 * Runs `job` once when the browser has nothing better to do, or before that
 * if `el` is about to be seen.
 */
export function beforehand(el: Element, job: () => void): () => void {
  let idle = 0;
  let timer = 0;
  const cancel = () => {
    observer.disconnect();
    if (idle) window.cancelIdleCallback(idle);
    clearTimeout(timer);
  };
  const run = () => {
    cancel();
    job();
  };
  const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && run(), {
    rootMargin: "60% 0px",
  });
  observer.observe(el);
  // Safari still lacks the idle callback.
  if ("requestIdleCallback" in window) idle = window.requestIdleCallback(run, { timeout: 2500 });
  else timer = setTimeout(run, 900) as unknown as number;
  return cancel;
}
