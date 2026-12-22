import gsap from "gsap";
import { onFirstSight } from "../first-sight";
import { SpringValue } from "../spring";
import { addRise, bury } from "./film";
import { SandStage } from "./stage";

/**
 * A title on one of the shared canvases:
 *
 *   stone   — it breaks out of the sand and stands there, and the camera that
 *             looks at it climbs with the scroll: from the ground, where it is
 *             a row of towers against the light, to almost overhead;
 *   written — a finger writes it in the sand.
 */
export interface SandTitleOptions {
  /** The stretch of page the sand covers, the box inside it, and the text. */
  root: HTMLElement;
  host: HTMLElement;
  title: HTMLElement;
  letters: HTMLElement[];
  kind: "stone" | "written";
  /** Whether it makes an entrance and follows the scroll. */
  animate: boolean;
  /** The same, read live: it pauses under a dialog. */
  moving: () => boolean;
}

/** Camera with the title at the bottom of the screen, and near the top. */
const VIEWS = {
  stone: { low: { tilt: 62, zoom: 1.08 }, high: { tilt: 9, zoom: 1 } },
  written: { low: { tilt: 48, zoom: 1.05 }, high: { tilt: 0, zoom: 1 } },
};
/** Share of the screen the title has to climb before it comes in. */
const LINE = 0.82;

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

export function sandTitle(o: SandTitleOptions): () => void {
  const { root, host, title, letters, kind, animate } = o;
  const stage = new SandStage({
    stage: root,
    host,
    shared: true,
    written: kind === "written",
    moving: o.moving,
  });
  const phone = innerWidth < 768;
  const { low, high } = VIEWS[kind];
  stage.look.depth = kind === "written" ? 0 : phone ? 0.6 : 0.46;
  Object.assign(stage.edge, { top: 0.32, bottom: 0.3, sides: phone ? 0.02 : 0.1 });
  Object.assign(stage.parallax, { x: 0.12, y: 0 });

  // Where the viewer is follows from where the title is on their screen.
  const climb = new SpringValue(0, 110, 22);
  const look = (seconds: number) => {
    const box = root.getBoundingClientRect();
    // They stand where the word can grow to both sides without leaving the
    // screen: in front of its middle, or near its start if that is at the edge.
    const { offsetLeft: before, offsetWidth: wide } = title;
    stage.eye.x = stage.pivot.x = (before + (wide * before) / Math.max(1, box.width - wide)) / box.width;
    const at = (box.top + box.height / 2) / innerHeight;
    climb.target = animate ? clamp((at - 0.16) / 0.84) : 0.3;
    if (seconds > 1) climb.snap(climb.target);
    else climb.step(seconds);
    const k = climb.value * climb.value * (3 - 2 * climb.value);
    stage.camera.tilt = lerp(high.tilt, low.tilt, k);
    stage.camera.zoom = lerp(high.zoom, low.zoom, k);
    stage.eye.y = animate ? (innerHeight * 0.6 - box.top) / box.height : 0.7;
    return !climb.settled;
  };
  stage.drive = look;
  const onScroll = () => {
    if (stage.near) stage.wake();
  };
  if (animate) window.addEventListener("scroll", onScroll, { passive: true });

  let tl: gsap.core.Timeline | null = null;
  let stop = () => {};
  let dead = false;
  const stand = () => {
    delete title.dataset.waiting;
    if (kind === "written") {
      stage.look.carve = 1;
      for (const letter of stage.letters) Object.assign(letter, { drop: 1, sand: 0, walls: 0 });
    }
    stage.wake();
  };
  const enter = () => {
    tl = gsap.timeline({ onUpdate: () => stage.wake(80), onComplete: () => stage.wake() });
    // Nothing shows before its turn, not even for the frame in between.
    for (const { el } of stage.letters) el.style.opacity = "0";
    delete title.dataset.waiting;
    if (kind === "written") write(tl, stage);
    else addRise(tl, stage, stage.letters, 0.1, undefined, 0.75);
  };

  if (animate) title.dataset.waiting = "";
  void stage.setTitle(title, letters).then(() => {
    if (dead) return;
    if (!animate) {
      stand();
      return;
    }
    if (kind === "written") {
      stage.look.carve = 1;
      for (const letter of stage.letters) Object.assign(letter, { drop: 0.75, sand: 0, walls: 0 });
    } else {
      stage.look.carve = 1;
      bury(stage.letters);
    }
    stage.wake();
    stop = onFirstSight(title, LINE, enter);
  });

  return () => {
    dead = true;
    stop();
    tl?.kill();
    window.removeEventListener("scroll", onScroll);
    delete title.dataset.waiting;
    stage.destroy();
  };
}

/** A finger crosses the bed and the word stays behind it. */
function write(tl: gsap.core.Timeline, stage: SandStage) {
  const { letters, title } = stage;
  const em = title?.em ?? 100;
  const xs = letters.map(({ x }) => x);
  const from = Math.min(...xs) - em * 0.3;
  const to = Math.max(...xs) + em * 0.3;
  const y = letters.reduce((sum, letter) => sum + letter.y, 0) / letters.length - em * 0.36;
  const seconds = Math.min(1.7, 0.5 + letters.length * 0.12);
  const finger = { k: 0 };
  tl.to(
    finger,
    {
      k: 1,
      duration: seconds,
      ease: "sine.inOut",
      onUpdate: () => {
        const x = lerp(from, to, finger.k);
        stage.touch(x, y + Math.sin((x / em) * 7.5) * em * 0.17);
        for (const letter of letters) {
          const done = clamp((x - letter.x + em * 0.1) / (em * 0.45));
          letter.drop = Math.max(letter.drop, 0.75 + done * 0.25);
        }
      },
    },
    0.15,
  );
}
