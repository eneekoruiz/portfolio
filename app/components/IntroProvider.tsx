"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface Intro {
  /** The opening is on, or about to be: the cover waits under it. */
  playing: boolean;
  finish: () => void;
}

const IntroContext = createContext<Intro | null>(null);

/**
 * It plays every time the home page loads, reloads included. A link to a
 * section or to another page goes straight there, and so does anyone who
 * asked for less movement.
 */
function wanted() {
  if (location.pathname !== "/" || (location.hash && location.hash !== "#hero")) return false;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    if (sessionStorage.getItem("portfolio-motion-enabled") === "false") return false;
  } catch {
    /* Storage may be unavailable. */
  }
  return true;
}

export function IntroProvider({ children }: { children: ReactNode }) {
  // The server's page says it is playing, so the cover never flashes before it.
  const [playing, setPlaying] = useState(true);
  const finish = useCallback(() => setPlaying(false), []);
  useEffect(() => {
    if (!wanted()) finish();
  }, [finish]);
  const value = useMemo(() => ({ playing, finish }), [playing, finish]);
  return <IntroContext.Provider value={value}>{children}</IntroContext.Provider>;
}

export function useIntro() {
  const intro = useContext(IntroContext);
  if (!intro) throw new Error("useIntro must be used inside IntroProvider");
  return intro;
}
