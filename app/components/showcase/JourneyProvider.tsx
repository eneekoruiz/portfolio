"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { PROJECTS, type ProjectId } from "../../data/showcase";
import { useMotionEnabled } from "../../hooks/useMotionEnabled";
import { lockBodyScroll } from "../../lib/body-scroll-lock";
import { getReturnPoint, setReturnPoint } from "../../lib/return-point";
import { CaseHero } from "./CaseHero";

/** What of the card can be carried over, and where it was. */
interface Shot {
  card: DOMRect;
  words: DOMRect[];
  stage: DOMRect | null;
  scene: string | null;
}

interface Trip {
  id: ProjectId;
  way: "in" | "out";
  from: Shot | null;
}

interface Journeys {
  /** The card turns into its case study. */
  open: (id: ProjectId, card: HTMLElement) => void;
  /** The case study turns back into its card. */
  close: (id: ProjectId) => void;
}

const JourneyContext = createContext<Journeys | null>(null);

export function useJourney() {
  const journeys = useContext(JourneyContext);
  if (!journeys) throw new Error("useJourney must be used inside JourneyProvider");
  return journeys;
}

const EASE = "cubic-bezier(.7, 0, .16, 1)";
const FLIGHT_MS = 820;
/** The colour covers the screen by then: the page behind can change. */
const COVERED_MS = 470;
/** A route that never arrives must not leave the reader behind a curtain. */
const PATIENCE_MS = 8000;
/** The panel ends a little larger than the screen, its round corners outside. */
const COVER = 1.08;
const RADIUS = 28;

function shoot(card: HTMLElement): Shot {
  const stage = card.querySelector<HTMLElement>(".stage");
  const scene = card.querySelector<HTMLElement>(".stage-scene");
  return {
    card: card.getBoundingClientRect(),
    words: Array.from(card.querySelectorAll("[data-word]"), (word) => word.getBoundingClientRect()),
    stage: stage && stage.offsetWidth ? stage.getBoundingClientRect() : null,
    scene: scene ? getComputedStyle(scene).transform : null,
  };
}

const settled = (animations: Animation[]) =>
  Promise.all(animations.map((animation) => animation.finished.catch(() => {})));

/**
 * Flies the pieces of the case study's first screen from their places on the
 * card to their own, or the other way round. Transforms only: the panel is a
 * full screen scaled down to the card, each word and the product are scaled
 * to the size they had there.
 */
function fly(shell: HTMLElement, shot: Shot, way: "in" | "out"): Animation[] {
  const animations: Animation[] = [];
  const back = way === "out";
  const run = (el: Element, card: Keyframe, page: Keyframe, options: KeyframeAnimationOptions = {}) => {
    animations.push(
      el.animate(back ? [page, card] : [card, page], {
        duration: FLIGHT_MS,
        easing: EASE,
        fill: "both",
        ...options,
      }),
    );
  };

  const width = shell.clientWidth;
  const height = shell.clientHeight;
  const { card } = shot;
  const sx = card.width / width;
  const sy = card.height / height;
  const veil = shell.querySelector<HTMLElement>(".journey-veil");
  if (veil) {
    veil.style.borderRadius = `${RADIUS / sx}px / ${RADIUS / sy}px`;
    run(
      veil,
      { transform: `translate(${card.left}px, ${card.top}px) scale(${sx}, ${sy})` },
      { transform: `translate(${(width * (1 - COVER)) / 2}px, ${(height * (1 - COVER)) / 2}px) scale(${COVER})` },
    );
  }

  shell.querySelectorAll<HTMLElement>("[data-word]").forEach((word, i) => {
    const there = shot.words[i];
    const here = word.getBoundingClientRect();
    if (!there?.height || !here.height) return;
    run(
      word,
      {
        transform: `translate(${there.left - here.left}px, ${there.top - here.top}px) scale(${there.height / here.height})`,
      },
      { transform: "none" },
      { delay: back ? 0 : i * 35 },
    );
  });

  const holder = shell.querySelector<HTMLElement>(".case-hero-stage");
  if (holder && shot.stage) {
    const { translate, rotate, scale } = getComputedStyle(holder);
    const pose = { translate, rotate, scale };
    // Where it is before its own pose moves it.
    holder.style.animation = "none";
    holder.style.translate = holder.style.rotate = "none";
    holder.style.scale = "1";
    const stage = holder.querySelector<HTMLElement>(".stage");
    const rest = (stage ?? holder).getBoundingClientRect();
    for (const property of ["animation", "translate", "rotate", "scale"])
      holder.style.removeProperty(property);
    const { stage: there } = shot;
    run(
      holder,
      {
        translate: `${there.left + there.width / 2 - (rest.left + rest.width / 2)}px ${
          there.top + there.height / 2 - (rest.top + rest.height / 2)
        }px`,
        rotate: "x 0deg",
        scale: String(there.width / rest.width),
      },
      pose,
    );
    const scene = holder.querySelector<HTMLElement>(".stage-scene");
    if (scene && shot.scene)
      run(scene, { transform: shot.scene }, { transform: getComputedStyle(scene).transform });
  }

  shell.querySelectorAll<HTMLElement>("[data-enter]").forEach((el, i) => {
    run(
      el,
      { opacity: 0, transform: "translateY(16px)" },
      { opacity: 1, transform: "none" },
      back ? { duration: 200, easing: "ease-out" } : { duration: 520, delay: 380 + i * 70, easing: "cubic-bezier(.16, 1, .3, 1)" },
    );
  });
  return animations;
}

const nextFrame = () =>
  new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));

/**
 * The way in and out of a case study. A copy of its first screen is laid over
 * the page exactly where the card is and grows into place; the real page
 * loads behind it and, being identical, takes over unnoticed.
 */
export function JourneyProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const motion = useMotionEnabled();
  const [trip, setTrip] = useState<Trip | null>(null);
  const shell = useRef<HTMLDivElement>(null);
  const arrival = useRef<{ url: string; arrive: () => void } | null>(null);

  const open = useCallback(
    (id: ProjectId, card: HTMLElement) => {
      if (arrival.current) return;
      const url = `/work/${id}`;
      setReturnPoint({ id, scrollY: location.pathname === "/" ? scrollY : (getReturnPoint()?.scrollY ?? null) });
      if (!motion) return router.push(url);
      router.prefetch(url);
      setTrip({ id, way: "in", from: shoot(card) });
    },
    [motion, router],
  );

  const close = useCallback(
    (id: ProjectId) => {
      if (arrival.current) return;
      const point = getReturnPoint();
      // From one case study to the next: home remembers where, not which.
      setReturnPoint({ id, scrollY: point?.id === id ? point.scrollY : null });
      if (!motion) return router.push("/", { scroll: false });
      router.prefetch("/");
      setTrip({ id, way: "out", from: null });
    },
    [motion, router],
  );

  useLayoutEffect(() => {
    const el = shell.current;
    if (!trip || !el) return;
    const { id, way, from } = trip;
    const url = way === "in" ? `/work/${id}` : "/";
    let over = false;
    let timers: ReturnType<typeof setTimeout>[] = [];
    let playing: Animation[] = [];
    const unlock = lockBodyScroll({ pauseMotion: false });
    const finish = () => {
      if (over) return;
      over = true;
      timers.forEach(clearTimeout);
      timers = [];
      playing.forEach((animation) => animation.cancel());
      unlock();
      arrival.current = null;
      setTrip(null);
    };
    let arrive = () => {};
    const arrived = new Promise<void>((resolve) => {
      arrive = resolve;
    });
    arrival.current = { url, arrive };
    timers.push(setTimeout(finish, PATIENCE_MS));

    const goIn = async (shot: Shot) => {
      playing = fly(el, shot, "in");
      timers.push(setTimeout(() => router.push(url), COVERED_MS));
      await Promise.all([settled(playing), arrived]);
      if (over) return;
      window.scrollTo({ top: 0, behavior: "instant" });
      await nextFrame();
      if (over) return;
      await el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: "forwards" }).finished.catch(() => {});
      finish();
      const title = document.querySelector<HTMLElement>(`[data-umbral-destination="${id}"] h1`);
      title?.setAttribute("tabindex", "-1");
      title?.focus({ preventScroll: true });
    };

    const goOut = async () => {
      // At the top of the page the copy is already identical to it; further
      // down it comes up from below like the next page of the book.
      if (window.scrollY > 8)
        await el.animate([{ transform: "translateY(100%)" }, { transform: "none" }], {
          duration: 480,
          easing: "cubic-bezier(.22, 1, .36, 1)",
        }).finished.catch(() => {});
      if (over) return;
      router.push(url, { scroll: false });
      await arrived;
      await nextFrame();
      if (over) return;
      const card = document.querySelector<HTMLElement>(`[data-project-card="${id}"]`);
      const box = card?.getBoundingClientRect();
      const onScreen = box && box.width > 0 && box.bottom > 60 && box.top < innerHeight - 60;
      playing = card && onScreen
        ? fly(el, shoot(card), "out")
        : [el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 320, fill: "forwards" })];
      await settled(playing);
      if (over) return;
      if (onScreen)
        await el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: "forwards" }).finished.catch(() => {});
      finish();
      card?.querySelector<HTMLElement>(".project-card-link")?.focus({ preventScroll: true });
    };

    void (way === "in" && from ? goIn(from) : goOut());

    // Back, Escape or a turn of the phone: show whatever page there is.
    const skip = () => {
      if (location.pathname !== url && way === "in") router.push(url);
      finish();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") skip();
    };
    const width = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth !== width) finish();
    };
    window.addEventListener("popstate", finish);
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("popstate", finish);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKey);
      if (!over) {
        over = true;
        timers.forEach(clearTimeout);
        unlock();
        arrival.current = null;
      }
    };
    // A trip is played once, with the router and motion it started with.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trip]);

  // The new page is in the document (its own effects have already run).
  useEffect(() => {
    if (arrival.current?.url === pathname) arrival.current.arrive();
  }, [pathname, trip]);

  const value = useMemo(() => ({ open, close }), [open, close]);
  return (
    <JourneyContext.Provider value={value}>
      {children}
      {trip && (
        <div
          key={`${trip.id}-${trip.way}`}
          ref={shell}
          className="journey"
          data-journey={trip.way}
          inert
          aria-hidden="true"
          style={{ "--tone": PROJECTS[trip.id].tone } as CSSProperties}
        >
          <div className="journey-veil tinted" />
          <CaseHero id={trip.id} still />
        </div>
      )}
    </JourneyContext.Provider>
  );
}
