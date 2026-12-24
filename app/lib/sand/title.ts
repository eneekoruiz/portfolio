import gsap from "gsap";
import { onFirstSight } from "../first-sight";
import { SpringValue } from "../spring";
import { addRise, bury } from "./film";
import { SandStage } from "./stage";

/**
 * A title on one of the shared canvases. It breaks out of the sand and stands
 * there, and the camera that looks at it climbs with the scroll: from the
 * ground, where it is a row of towers against the light, to almost overhead.
 */
export interface SandTitleOptions {
  /** The stretch of page the sand covers, the box inside it, and the text. */
  root: HTMLElement;
  host: HTMLElement;
  title: HTMLElement;
  letters: HTMLElement[];
  /** Whether it makes an entrance and follows the scroll. */
  animate: boolean;
  /** The same, read live: it pauses under a dialog. */
  moving: () => boolean;
}

/** Camera with the title at the bottom of the screen, and near the top. */
const LOW = { tilt: 62, zoom: 1.08 };
const HIGH = { tilt: 9, zoom: 1 };
/** Share of the screen the title has to climb before it comes in. */
const LINE = 0.82;

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

export function sandTitle(o: SandTitleOptions): () => void {
  const { root, host, title, letters, animate } = o;
  const stage = new SandStage({ stage: root, host, shared: true, moving: o.moving });
  const phone = innerWidth < 768;
  stage.look.depth = phone ? 0.6 : 0.46;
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
    stage.camera.tilt = lerp(HIGH.tilt, LOW.tilt, k);
    stage.camera.zoom = lerp(HIGH.zoom, LOW.zoom, k);
    stage.eye.y = animate ? (innerHeight * 0.6 - box.top) / box.height : 0.7;
    // The faster it goes by, the more wind there is on the sand.
    stage.look.gust = Math.min(1, Math.abs(climb.velocity) * 0.7);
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
  const enter = () => {
    tl = gsap.timeline({ onUpdate: () => stage.wake(80), onComplete: () => stage.wake() });
    // Nothing shows before its turn, not even for the frame in between, or if
    // the letters have been read again since (a turn of the phone).
    bury(stage.letters);
    for (const { el } of stage.letters) el.style.opacity = "0";
    delete title.dataset.waiting;
    addRise(tl, stage, stage.letters, 0.1, { sweep: 0.75 });
  };

  void stage.setTitle(title, letters).then(() => {
    if (dead) return;
    if (animate) {
      stage.look.carve = 1;
      bury(stage.letters);
      stop = onFirstSight(title, LINE, enter);
    }
    stage.wake();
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
