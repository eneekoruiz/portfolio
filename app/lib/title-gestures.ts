import gsap from "gsap";

/**
 * How each section title arrives. One material, sand, and the same faces
 * everywhere; but the name and the projects are the only ones that stand up
 * in stone (lib/sand). The rest each have their own way of coming in, so the
 * page keeps its voice without repeating itself.
 *
 * All of them are one short pass over the letters, with transforms and
 * opacity only, and leave nothing running.
 */
export type Gesture = "wind" | "stamp" | "flip";

type Play = (letters: HTMLElement[], tl: gsap.core.Timeline) => void;

export const GESTURES: Record<Gesture, Play> = {
  /** Blown in from the left, leaning, and upright as the wind dies down. */
  wind(letters, tl) {
    tl.fromTo(
      letters,
      { x: "-0.9em", y: "0.12em", skewX: 28, opacity: 0 },
      {
        x: 0,
        y: 0,
        skewX: 0,
        opacity: 1,
        duration: 0.95,
        ease: "power3.out",
        stagger: 0.026,
      },
    );
  },

  /** Pressed onto the page letter by letter, each with its own weight. */
  stamp(letters, tl) {
    letters.forEach((letter, i) => {
      const at = i * 0.045;
      tl.fromTo(
        letter,
        { scale: 1.7, rotation: i % 2 ? 5 : -4, opacity: 0 },
        { scale: 0.95, rotation: 0, opacity: 1, duration: 0.2, ease: "power3.in" },
        at,
      ).to(letter, { scale: 1, duration: 0.28, ease: "back.out(3)" }, at + 0.2);
    });
  },

  /** Turned over one after another, like a departure board. */
  flip(letters, tl) {
    tl.fromTo(
      letters,
      { rotationX: -96, opacity: 0, transformPerspective: 700, transformOrigin: "50% 60% -0.3em" },
      { rotationX: 0, opacity: 1, duration: 0.62, ease: "back.out(1.6)", stagger: 0.034 },
    );
  },
};
