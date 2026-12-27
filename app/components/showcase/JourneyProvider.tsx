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
import { isProjectId, PROJECTS, type ProjectId } from "../../data/showcase";
import { useMotionEnabled } from "../../hooks/useMotionEnabled";
import { lockScroll } from "../../lib/scroll-lock";
import { getReturnPoint, setReturnPoint } from "../../lib/return-point";
import { CaseHero } from "./CaseHero";
import { ProjectName } from "./ProjectName";

/** What of the card can be carried over, and where it was. */
interface Shot {
  card: DOMRect;
  words: DOMRect[];
  stage: DOMRect | null;
  scene: string | null;
  /** How open its laptop is. */
  hinge: string | null;
}

interface Trip {
  id: ProjectId;
  /** Where it was on its card. Null on the way out: a curtain falls instead. */
  from: Shot | null;
  url: string;
  /** Changes the page, once it is covered. */
  go: () => void;
}

interface Journeys {
  /** The card turns into its case study. */
  open: (id: ProjectId, card: HTMLElement) => void;
  /** A curtain falls on the case study and lifts on its card. */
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
/** The curtain: it falls fast and lands softly, and takes a breath to lift. */
const FALL: KeyframeAnimationOptions = { duration: 520, easing: "cubic-bezier(.55, 0, .1, 1)" };
const LIFT: KeyframeAnimationOptions = { duration: 760, easing: "cubic-bezier(.76, 0, .2, 1)", fill: "both" };
/** The name is on its card before the edge of the curtain gets there. */
const LAND: KeyframeAnimationOptions = { duration: 480, easing: EASE, fill: "both" };
/** A route that never arrives must not leave the reader behind a curtain. */
const PATIENCE_MS = 8000;
/** The panel ends a little larger than the screen, its round corners outside. */
const COVER = 1.08;
const RADIUS = 28;

const boxes = (within: Element) =>
  Array.from(within.querySelectorAll("[data-word]"), (word) => word.getBoundingClientRect());

function shoot(card: HTMLElement): Shot {
  const stage = card.querySelector<HTMLElement>(".stage");
  const pose = (part: string) => {
    const el = card.querySelector<HTMLElement>(part);
    return el ? getComputedStyle(el).transform : null;
  };
  return {
    card: card.getBoundingClientRect(),
    words: boxes(card),
    stage: stage && stage.offsetWidth ? stage.getBoundingClientRect() : null,
    scene: pose(".stage-scene"),
    hinge: pose(".laptop-base"),
  };
}

/** The transform that takes a word from its place to another, at its size there. */
const onto = (here: DOMRect, there: DOMRect | undefined) =>
  there?.height && here.height
    ? `translate(${there.left - here.left}px, ${there.top - here.top}px) scale(${there.height / here.height})`
    : "none";

const settled = (animations: Animation[]) =>
  Promise.all(animations.map((animation) => animation.finished.catch(() => {})));

/**
 * Flies the pieces of the card to their places on the case study's first
 * screen. Transforms only: the panel is a full screen scaled down to the
 * card, each word and the product are scaled to the size they had there.
 */
function fly(shell: HTMLElement, shot: Shot): Animation[] {
  const animations: Animation[] = [];
  const run = (el: Element, card: Keyframe, page: Keyframe, options: KeyframeAnimationOptions = {}) => {
    animations.push(el.animate([card, page], { duration: FLIGHT_MS, easing: EASE, fill: "both", ...options }));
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
    run(word, { transform: onto(word.getBoundingClientRect(), shot.words[i]) }, { transform: "none" }, { delay: i * 35 });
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
    for (const [part, was] of [
      [".stage-scene", shot.scene],
      [".laptop-base", shot.hinge],
    ] as const) {
      const el = holder.querySelector<HTMLElement>(part);
      if (el && was) run(el, { transform: was }, { transform: getComputedStyle(el).transform });
    }
  }

  shell.querySelectorAll<HTMLElement>("[data-enter]").forEach((el, i) => {
    run(
      el,
      { opacity: 0, transform: "translateY(16px)" },
      { opacity: 1, transform: "none" },
      { duration: 520, delay: 380 + i * 70, easing: "cubic-bezier(.16, 1, .3, 1)" },
    );
  });
  return animations;
}

/** From one case study to the next: home remembers where, not which. */
const rememberCard = (id: ProjectId) => {
  const point = getReturnPoint();
  setReturnPoint({ id, scrollY: point?.id === id ? point.scrollY : null });
};

/**
 * Who answers first when the reader goes back. Asked from here, before the
 * page starts: Next.js listens to the same event at the same place, where
 * browsers go strictly by order of arrival.
 */
let backFirst: ((event: PopStateEvent) => void) | null = null;
if (typeof window !== "undefined") window.addEventListener("popstate", (event) => backFirst?.(event), { capture: true });

const nextFrame = () =>
  new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));

/**
 * The way in and out of a case study. In, a copy of its first screen is laid
 * over the page exactly where the card is and grows into place; the real page
 * loads behind it and, being identical, takes over unnoticed. Out, a curtain
 * in the project's colour falls over it with its name, and lifts on the home
 * page once the name is back on its card.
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
      // The way back is ours: the browser would move this page under the
      // curtain to where the other one was (release, useReturnPoint).
      history.scrollRestoration = "manual";
      router.prefetch(url);
      setTrip({ id, from: shoot(card), url, go: () => router.push(url) });
    },
    [motion, router],
  );

  const close = useCallback(
    (id: ProjectId) => {
      if (arrival.current) return;
      rememberCard(id);
      const go = () => router.push("/", { scroll: false });
      if (!motion) return go();
      router.prefetch("/");
      setTrip({ id, from: null, url: "/", go });
    },
    [motion, router],
  );

  // The browser's own way back gets the curtain too. Next.js changes the page
  // as soon as it hears of it, so it hears once the page is covered. After a
  // swipe the browser has already shown the page behind: nothing to add.
  useEffect(() => {
    const id = pathname.split("/work/")[1];
    if (!motion || !isProjectId(id)) return;
    backFirst = (event) => {
      if (arrival.current || event.hasUAVisualTransition || location.pathname === pathname) return;
      event.stopImmediatePropagation();
      rememberCard(id);
      const { state } = event;
      setTrip({
        id,
        from: null,
        url: location.pathname,
        go: () => window.dispatchEvent(new PopStateEvent("popstate", { state })),
      });
    };
    return () => {
      backFirst = null;
    };
  }, [motion, pathname]);

  useLayoutEffect(() => {
    const el = shell.current;
    if (!trip || !el) return;
    const { id, from, url } = trip;
    let over = false;
    let gone = false;
    let timers: ReturnType<typeof setTimeout>[] = [];
    let playing: Animation[] = [];
    const unlock = lockScroll();
    const go = () => {
      if (gone) return;
      gone = true;
      trip.go();
    };
    const release = () => {
      over = true;
      timers.forEach(clearTimeout);
      timers = [];
      unlock();
      arrival.current = null;
      history.scrollRestoration = "auto";
    };
    const finish = () => {
      if (over) return;
      release();
      playing.forEach((animation) => animation.cancel());
      setTrip(null);
    };
    /** Escape, a turn of the phone or a route that never arrives: straight there. */
    const skip = () => {
      if (over) return;
      go();
      finish();
    };
    let arrive = () => {};
    const arrived = new Promise<void>((resolve) => {
      arrive = resolve;
    });
    arrival.current = { url, arrive };
    timers.push(setTimeout(skip, PATIENCE_MS));

    const goIn = async (shot: Shot) => {
      playing = fly(el, shot);
      timers.push(setTimeout(go, COVERED_MS));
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
      const curtain = el.querySelector<HTMLElement>(".journey-curtain")!;
      const name = el.querySelector<HTMLElement>(".project-name")!;
      const up = { transform: `translateY(${-curtain.offsetHeight}px)` };
      // The name comes down with it, as if it were printed on the cloth.
      playing = [curtain, name].map((part) => part.animate([up, { transform: "none" }], FALL));
      await settled(playing);
      if (over) return;
      // However long the page takes, the name keeps coming closer.
      const drift = name.animate([{ scale: 1 }, { scale: 1.08 }], { duration: 5000, easing: "ease-out", fill: "both" });
      playing = [drift];
      go();
      await arrived;
      if (over) return;
      if (url !== "/") window.scrollTo({ top: 0, behavior: "instant" });
      await nextFrame();
      if (over) return;
      const card = document.querySelector<HTMLElement>(`[data-project-card="${id}"]`);
      const box = card?.getBoundingClientRect();
      const onScreen = box && box.width > 0 && box.bottom > 60 && box.top < innerHeight - 60;
      const seen = boxes(el);
      drift.cancel();
      if (card && onScreen) {
        const there = boxes(card);
        const rest = boxes(el);
        playing = Array.from(el.querySelectorAll("[data-word]"), (word, i) =>
          word.animate([{ transform: onto(rest[i], seen[i]) }, { transform: onto(rest[i], there[i]) }], LAND),
        );
      } else playing = [name.animate([{ transform: "none" }, up], LIFT)];
      playing.push(curtain.animate([{ transform: "none" }, up], LIFT));
      await settled(playing);
      if (over) return;
      finish();
      card?.querySelector<HTMLElement>(".project-card-link")?.focus({ preventScroll: true });
    };

    void (from ? goIn(from) : goOut());

    // Back again while it plays: whatever page that is. The one it kept back
    // itself, and lets through now, is not the reader's.
    const onBack = (event: PopStateEvent) => event.isTrusted && finish();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") skip();
    };
    const width = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth !== width) skip();
    };
    window.addEventListener("popstate", onBack);
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("popstate", onBack);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKey);
      if (!over) release();
    };
  }, [trip]);

  // The new page is in the document (its own effects have already run).
  useEffect(() => {
    if (arrival.current?.url === pathname) arrival.current.arrive();
    // Nothing on top of it any more, or there never was: the product lands
    // (showcase.css), whichever way one came to its case study.
    if (!trip) document.querySelector<HTMLElement>("[data-umbral-destination]")?.setAttribute("data-landed", "");
  }, [pathname, trip]);

  const value = useMemo(() => ({ open, close }), [open, close]);
  return (
    <JourneyContext.Provider value={value}>
      {children}
      {trip && (
        <div
          key={`${trip.id}${trip.url}`}
          ref={shell}
          className="journey"
          data-journey={trip.from ? "in" : "out"}
          inert
          aria-hidden="true"
          style={{ "--tone": PROJECTS[trip.id].tone } as CSSProperties}
        >
          {trip.from ? (
            <>
              <div className="journey-veil tinted" />
              <CaseHero id={trip.id} still />
            </>
          ) : (
            <>
              <div className="journey-curtain tinted" />
              <ProjectName id={trip.id} as="p" />
            </>
          )}
        </div>
      )}
    </JourneyContext.Provider>
  );
}
