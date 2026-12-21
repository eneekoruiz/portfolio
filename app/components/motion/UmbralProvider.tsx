"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { materia, setMateriaPalette } from "../../lib/materia";
import { useMotionEnabled } from "../../hooks/useMotionEnabled";
import { usePreferredMotion } from "../../hooks/usePreferredMotion";

interface Request {
  source: HTMLElement;
  id: string;
  color: string;
  url: string;
}
type Navigate = (request: Request) => void;
const Context = createContext<Navigate | null>(null);
export const umbral = { active: false };

export function useUmbral() {
  const navigate = useContext(Context);
  if (!navigate) throw new Error("useUmbral requires UmbralProvider");
  return navigate;
}

interface Journey {
  url: string;
  id: string;
  arrived: boolean;
  expanded: boolean;
  complete: () => void;
  dispose: () => void;
}

export function UmbralProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const shellRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const journeyRef = useRef<Journey | null>(null);
  const enabled = useMotionEnabled();
  const reduced = usePreferredMotion();

  /**
   * Card → case study, as a colour wipe:
   *
   *   open   — a panel in the project's own colour grows out of the card to
   *            fill the screen (a transform from the card's box, so it runs
   *            on the compositor; corners straighten as it grows) and the
   *            project's name stands up letter by letter, the way the titles
   *            rise out of the sand, with no mask to clip the italic. Next
   *            mounts the page underneath meanwhile;
   *   reveal — once the page is there the colour wipes away upwards,
   *            uncovering it, while the name glides onto the real heading
   *            and takes its colour; then it hands over to the heading.
   *
   * No cut and no pale, empty screen while the route loads: the colour is
   * the waiting. Touch screens get the same journey.
   */
  const navigate = useCallback<Navigate>(
    ({ source, id, color, url }) => {
      if (journeyRef.current) return;
      const shell = shellRef.current;
      if (!shell || !enabled || reduced) {
        router.push(url, { scroll: false });
        return;
      }
      const rect = source.getBoundingClientRect();
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const name =
        source.querySelector("[data-project-title]")?.textContent?.trim() ?? "";
      const veil = document.createElement("div");
      veil.className = "umbral-veil";
      const mask = document.createElement("div");
      mask.className = "umbral-title-mask";
      const title = document.createElement("div");
      title.className = "umbral-title";
      title.setAttribute("aria-hidden", "true");
      // One span per letter, words kept whole so a long name wraps cleanly.
      const letters: HTMLElement[] = [];
      name.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          title.append(" ");
          return;
        }
        const word = document.createElement("span");
        word.className = "umbral-word";
        for (const ch of part) {
          const letter = document.createElement("span");
          letter.className = "umbral-letter";
          letter.textContent = ch;
          word.appendChild(letter);
          letters.push(letter);
        }
        title.appendChild(word);
      });
      mask.appendChild(title);
      shell.replaceChildren(veil, mask);
      shell.style.setProperty("--umbral-accent", color);
      shell.hidden = false;
      gsap.set(shell, { opacity: 1 });
      // A long word ("RECORDATORIOS") must fit the phone's width whole:
      // shrink the type until the widest word fits, never cut a letter.
      const room = mask.clientWidth;
      const widest = Math.max(
        0,
        ...Array.from(title.children, (word) => (word as HTMLElement).offsetWidth),
      );
      if (room && widest > room) {
        const size = parseFloat(getComputedStyle(title).fontSize);
        title.style.fontSize = `${Math.floor((size * room) / widest)}px`;
      }
      // The panel starts as the card: its box, its rounded corners (kept
      // round under the uneven scale by giving each axis its own radius).
      const sx = Math.max(0.05, rect.width / vw);
      // The panel is as tall as the large viewport (under the phone's bars).
      const sy = Math.max(0.05, rect.height / (veil.offsetHeight || vh));
      gsap.set(veil, {
        transformOrigin: "0 0",
        x: rect.left,
        y: rect.top,
        scaleX: sx,
        scaleY: sy,
        borderRadius: `${18 / sx}px / ${18 / sy}px`,
        force3D: true,
      });
      gsap.set(letters, {
        opacity: 0,
        rotationX: 72,
        yPercent: 8,
        transformPerspective: 700,
        transformOrigin: "50% 88%",
      });
      setMateriaPalette(color, materia.secondary);
      materia.warp.target = 1;
      umbral.active = true;
      const oldOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      window.__lenis?.stop();
      document.documentElement.dataset.umbral = "active";
      const content = contentRef.current;
      if (content) content.inert = true;

      let disposed = false;
      let handingOff = false;
      let destinationTitle: HTMLElement | null = null;
      let timeout: ReturnType<typeof setTimeout>;
      const timelines: gsap.core.Timeline[] = [];
      const dispose = () => {
        if (disposed) return;
        disposed = true;
        clearTimeout(timeout);
        for (const tl of timelines) tl.kill();
        if (content) {
          gsap.killTweensOf(content);
          content.style.removeProperty("opacity");
          content.inert = false;
        }
        shell.hidden = true;
        shell.replaceChildren();
        shell.removeAttribute("style");
        materia.warp.target = 0;
        umbral.active = false;
        journeyRef.current = null;
        delete document.documentElement.dataset.umbral;
        document.body.style.overflow = oldOverflow;
        window.__lenis?.start();
      };
      const finishFocus = () => {
        dispose();
        destinationTitle?.setAttribute("tabindex", "-1");
        destinationTitle?.focus({ preventScroll: true });
      };
      const complete = () => {
        const journey = journeyRef.current;
        if (disposed || handingOff || !journey?.arrived || !journey.expanded)
          return;
        handingOff = true;
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        const destination = document.querySelector<HTMLElement>(
          `[data-umbral-destination="${CSS.escape(id)}"]`,
        );
        destinationTitle = destination?.querySelector<HTMLElement>("h1") ?? null;
        if (content) content.style.opacity = "1";
        // Stop the drift where it is; the glide takes the name from there.
        for (const tl of timelines) tl.kill();
        const handoff = gsap.timeline({ onComplete: finishFocus });
        timelines.push(handoff);
        if (destinationTitle) {
          // Glide onto the real heading while the colour leaves.
          for (const word of title.children) (word as HTMLElement).style.overflow = "visible";
          const a = title.getBoundingClientRect();
          const b = destinationTitle.getBoundingClientRect();
          const scale = a.height ? Math.min(1.4, Math.max(0.7, b.height / a.height)) : 1;
          handoff.to(
            title,
            {
              x: b.left + b.width / 2 - (a.left + a.width / 2),
              y: b.top + b.height / 2 - (a.top + a.height / 2),
              scale,
              duration: 0.8,
              ease: "expo.inOut",
              overwrite: "auto",
            },
            0,
          );
        } else {
          handoff.to(title, { opacity: 0, duration: 0.3 }, 0);
        }
        // The colour slides away upwards and uncovers the page.
        handoff.to(veil, { yPercent: -100, duration: 0.8, ease: "expo.inOut", force3D: true }, 0);
        handoff.to(title, { color: color, duration: 0.45, ease: "power2.out" }, 0.2);
        // The real heading is underneath, in place: hand over to it.
        handoff.to(title, { opacity: 0, duration: 0.18, ease: "power1.out" }, 0.72);
      };
      const journey: Journey = {
        url,
        id,
        arrived: false,
        expanded: false,
        complete,
        dispose,
      };
      journeyRef.current = journey;

      const open = gsap.timeline({
        onComplete: () => {
          journey.expanded = true;
          complete();
        },
      });
      timelines.push(open);
      open
        .to(
          veil,
          {
            x: 0,
            y: 0,
            scaleX: 1,
            scaleY: 1,
            borderRadius: "0px / 0px",
            duration: 0.72,
            ease: "expo.inOut",
            force3D: true,
          },
          0,
        )
        .to(
          letters,
          {
            opacity: 1,
            rotationX: 0,
            yPercent: 0,
            duration: 0.8,
            ease: "expo.out",
            stagger: Math.min(0.03, 0.45 / Math.max(1, letters.length)),
          },
          0.36,
        );
      // While the route loads the name keeps drifting closer, so the wait
      // reads as a camera move rather than a frozen frame. Its own timeline:
      // the panel counts as open as soon as it covers the screen.
      const drift = gsap.timeline({ delay: 0.9 });
      drift.to(title, { scale: 1.06, duration: 2.4, ease: "sine.out" });
      timelines.push(drift);
      if (content)
        open.to(content, { opacity: 0, duration: 0.3, ease: "power1.out" }, 0.45);
      // Next navigates during the expansion, rather than waiting behind a
      // loading screen, but only once the panel covers the card's
      // surroundings, so the old page never swaps under a half-open panel.
      // The case study must open at its top, on its title: the home page's
      // scroll position would land it mid-way through its pinned studio.
      router.prefetch(url);
      open.call(() => router.push(url), undefined, 0.5);
      timeout = setTimeout(dispose, 8000);
    },
    [enabled, reduced, router],
  );

  useEffect(() => {
    const journey = journeyRef.current;
    if (!journey) return;
    if (pathname === journey.url) {
      journey.arrived = true;
      const frame = requestAnimationFrame(journey.complete);
      return () => cancelAnimationFrame(frame);
    }
  }, [pathname]);

  useEffect(() => {
    const skip = () => journeyRef.current?.dispose();
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") skip();
    };
    // Phones resize the viewport's height when the URL bar slides; only a
    // real width change cancels the journey.
    let width = window.innerWidth;
    const resize = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      skip();
    };
    window.addEventListener("popstate", skip);
    window.addEventListener("resize", resize);
    window.addEventListener("keydown", escape);
    return () => {
      skip();
      window.removeEventListener("popstate", skip);
      window.removeEventListener("resize", resize);
      window.removeEventListener("keydown", escape);
    };
  }, []);
  useEffect(() => {
    if (!enabled || reduced) journeyRef.current?.dispose();
  }, [enabled, reduced]);
  const value = useMemo(() => navigate, [navigate]);
  return (
    <Context.Provider value={value}>
      <div ref={contentRef}>{children}</div>
      <div
        ref={shellRef}
        className="umbral-surface fixed inset-0 z-[99990] overflow-hidden pointer-events-auto"
        hidden
        inert
        aria-hidden="true"
      />
    </Context.Provider>
  );
}
