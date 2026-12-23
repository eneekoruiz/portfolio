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
 * asked for less movement. The head of the page decides it before the first
 * paint (layout.tsx).
 */
export const introWanted = () => document.documentElement.dataset.opening !== "off";

export function IntroProvider({ children }: { children: ReactNode }) {
  // The server's page says it is playing, so the cover never flashes before it.
  const [playing, setPlaying] = useState(true);
  const finish = useCallback(() => setPlaying(false), []);
  useEffect(() => {
    if (!introWanted()) finish();
  }, [finish]);
  const value = useMemo(() => ({ playing, finish }), [playing, finish]);
  return <IntroContext.Provider value={value}>{children}</IntroContext.Provider>;
}

export function useIntro() {
  const intro = useContext(IntroContext);
  if (!intro) throw new Error("useIntro must be used inside IntroProvider");
  return intro;
}
