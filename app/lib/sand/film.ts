import gsap from "gsap";
import type { Letter, SandStage, StagedTitle } from "./stage";

/**
 * The opening, a little over four seconds in a single shot over the sand. It
 * says one sentence, "Bienvenido, soy Eneko Ruiz", and half of it is the name:
 *
 *   welcome — a low camera, almost at ground level, drifts over the dunes.
 *             The word is pressed into the bed; the wind crosses it and each
 *             letter breaks out of its mould and stands up like a tower, sand
 *             running down its sides. Then they go under again;
 *   soy     — the camera flies off across the bed, faster than the wind, and
 *             this one goes by underneath, there and gone;
 *   name    — it brakes in front of the largest stones. They come up slowly,
 *             still covered, shaking the ground; the wind blows the sand off
 *             their faces, and the camera climbs over them until it looks
 *             straight down: the towers become the title, and land.
 *
 * Only plain numbers are tweened; the stage writes each frame at once to the
 * canvas and to the page. Where there is no GPU the same shot plays with
 * flat letters.
 */

const EYE_LOW = { x: 0.5, y: 0.42, z: 1100 };

/** Seconds from the first letter breaking the sand to the last. */
const SWEEP = 0.55;

/** How far along the title each letter stands, 0–1. */
function order(letters: Letter[]) {
  const xs = letters.map((letter) => letter.x);
  const from = Math.min(...xs);
  const span = Math.max(1, Math.max(...xs) - from);
  return xs.map((x) => (x - from) / span);
}

/** Under the sand, with only the mould showing. */
export function bury(letters: Letter[]) {
  for (const letter of letters) {
    letter.drop = letter.sand = 1;
    letter.walls = 1;
  }
}

/** Each letter breaks the surface when the wind reaches it. */
export function addRise(
  tl: gsap.core.Timeline,
  stage: SandStage,
  letters: Letter[],
  at: number,
  {
    onLetter,
    sweep = SWEEP,
    time = 0.95,
    /** How long the sand stays on a face after its letter starts to come up. */
    covered = 0.12,
    blow = 0.34,
  }: { onLetter?: (letter: Letter) => void; sweep?: number; time?: number; covered?: number; blow?: number } = {},
) {
  const turn = order(letters);
  letters.forEach((letter, i) => {
    const t = at + turn[i] * sweep;
    tl.to(letter, { drop: 0, duration: time, ease: "power3.out" }, t)
      .to(letter, { sand: 0, duration: 0.75, ease: "power1.inOut" }, t + covered)
      .add(() => {
        stage.impactUnder(letter, blow);
        onLetter?.(letter);
      }, t + 0.03);
  });
  tl.to(stage.look, { pour: 1, duration: 0.2, ease: "none" }, at)
    .to(stage.look, { pour: 0, duration: 0.9, ease: "power1.in" }, at + sweep + covered + 0.23)
    // Their moulds go with the last of them.
    .to(stage.look, { carve: 0, duration: 0.3, ease: "none" }, at + sweep + 0.3);
}

export interface Film {
  stage: SandStage;
  /** "Bienvenido", "soy" and the name. */
  welcome: StagedTitle;
  iam: StagedTitle;
  name: StagedTitle;
  /** What comes in once the name stands. */
  ui: HTMLElement[];
  /** A letter of the welcome has just broken the surface. */
  onLetter?: (letter: Letter) => void;
  /** The welcome is standing. */
  onStanding?: () => void;
  onDone: () => void;
}

export interface Playing {
  /** Straight to the name, in half a second. */
  skip: () => void;
  kill: () => void;
}

/** The resting camera, from wherever it is now. */
function settle(tl: gsap.core.Timeline, stage: SandStage, at: number, duration: number, ease: string) {
  tl.to(stage.camera, { tilt: 0, yaw: 0, zoom: 1, x: 0, y: 0, z: 0, duration, ease }, at)
    .to(stage.eye, { x: 0.5, y: 0.95, z: 1300, duration, ease }, at)
    .to(stage.look, { depth: 0.2, duration, ease }, at)
    .to(stage.edge, { top: 0.16, bottom: 0.2, sides: 0, duration, ease }, at);
}

export function playFilm(film: Film): Playing {
  const { stage, welcome, iam, name, ui, onLetter, onStanding, onDone } = film;
  const phone = stage.width < 768;
  const { pan, shift, camera, look } = stage;
  // Where on the bed "soy" and the name stand: up the way the camera flies.
  const IAM = -stage.height * 1.1;
  const NAME = IAM - stage.height * 1.2;
  // As close as each word lets it: its first and last letters stay in frame.
  const close = (title: StagedTitle, most: number) =>
    Math.max(0.8, Math.min(most, (stage.width * (phone ? 0.86 : 0.9)) / title.width));

  stage.playing = true;
  for (const title of [welcome, iam, name]) bury(title.letters);
  Object.assign(camera, {
    tilt: phone ? 55 : 58,
    yaw: phone ? -3 : -4,
    zoom: close(welcome, 1.62),
    x: 0,
    y: 0,
    z: 0,
  });
  Object.assign(stage.eye, EYE_LOW);
  Object.assign(look, { depth: phone ? 0.62 : 0.55, carve: 1, gust: 0, pour: 0 });
  // On a phone the camera has to step back to fit the name, and would see
  // where the bed ends on either side.
  Object.assign(stage.edge, { top: 0.3, bottom: 0.06, sides: phone ? 0.14 : 0 });
  pan.x = 0;
  pan.y = stage.height * 0.05;
  gsap.set(ui, { opacity: 0, y: 14 });

  // The title on stage stays put on the bed while the camera flies over it.
  let anchor = 0;
  // The ground trembles as the towers come up.
  const tremor = { k: 0 };
  const follow = () => {
    shift.y = anchor - pan.y;
    const t = performance.now() / 1000;
    camera.x = Math.sin(t * 61) * tremor.k;
    camera.y = Math.sin(t * 47 + 1) * tremor.k;
    stage.wake(120);
  };
  const enter = (title: StagedTitle, at: number) => {
    anchor = at;
    look.carve = 1;
    stage.use(title);
    follow();
  };
  enter(welcome, 0);

  let over = false;
  const finish = () => {
    if (over) return;
    over = true;
    onDone();
  };
  /**
   * From here on the stage answers to the scroll and the pointer again. The
   * camera stays over the stretch of sand it flew to (`pan`).
   */
  const rest = () => {
    stage.rest();
    stage.playing = false;
  };
  const tl = gsap.timeline({
    onUpdate: follow,
    onComplete: () => {
      gsap.set(ui, { clearProps: "opacity,transform" });
      rest();
      finish();
    },
  });
  const quake = (at: number, k: number, seconds: number) =>
    tl.to(tremor, { k, duration: 0.2 }, at)
      .to(tremor, { k: 0, duration: 0.8, ease: "power2.out" }, at + seconds);
  const wind = (at: number, k: number, seconds: number) =>
    tl.to(look, { gust: k, duration: seconds * 0.4, ease: "power1.in" }, at)
      .to(look, { gust: 0, duration: seconds * 0.6, ease: "power1.out" }, at + seconds * 0.4);

  // Bienvenido: up at once, and a second to read it.
  const RISE = 0.08;
  tl.to(pan, { y: 0, duration: 1.4, ease: "none" }, 0)
    .to(camera, { yaw: phone ? 1.5 : 2.5, duration: 2.2, ease: "sine.inOut" }, 0);
  wind(0, 0.55, 1.2);
  quake(RISE, 2.2, 0.42);
  addRise(tl, stage, welcome.letters, RISE, { onLetter, sweep: 0.42 });
  tl.add(() => onStanding?.(), RISE + 0.95);
  const FLY = 1.45;
  const turn = order(welcome.letters);
  welcome.letters.forEach((letter, i) => {
    const t = FLY - 0.08 + turn[i] * 0.2;
    tl.to(letter, { drop: 1, duration: 0.4, ease: "power2.in" }, t)
      .to(letter, { sand: 1, duration: 0.3, ease: "power1.in" }, t);
  });

  // One flight all the way to the name, over "soy": each stands where the
  // camera has not got to yet, once the one before is out of the picture.
  const FLIGHT = 1.45;
  tl.to(pan, { y: NAME, duration: FLIGHT, ease: "power1.inOut" }, FLY)
    .to(camera, { zoom: close(iam, phone ? 1.6 : 1.9), duration: FLIGHT * 0.45, ease: "sine.inOut" }, FLY)
    .add(() => enter(iam, IAM), FLY + FLIGHT * 0.33)
    .to(iam.letters, { drop: 0, sand: 0, duration: 0.22, ease: "power2.out" }, FLY + FLIGHT * 0.33);
  wind(FLY, 1, FLIGHT);

  // Eneko Ruiz.
  const NAMED = FLY + FLIGHT * 0.63;
  tl.add(() => {
    look.depth = phone ? 0.8 : 0.72;
    enter(name, NAME);
  }, NAMED)
    // Their shadows reach the end of the bed: it melts away before that.
    .to(stage.edge, { bottom: 0.18, duration: 0.5 }, NAMED)
    // From edge to edge: seen from so low, a phone's two lines leave room for more.
    .to(camera, { zoom: close(name, 1.9) * (phone ? 1.2 : 1.1), tilt: 60, yaw: 0, duration: 0.75, ease: "sine.out" }, NAMED);
  quake(NAMED + 0.1, phone ? 3 : 4.5, 0.75);
  addRise(tl, stage, name.letters, NAMED + 0.1, { sweep: 0.36, time: 1.15, covered: 0.5, blow: 0.5 });
  const CRANE = NAMED + 0.75;
  wind(CRANE - 0.2, 0.7, 0.9);
  settle(tl, stage, CRANE, 1.35, "power3.inOut");
  // It lands: one last wave crosses the bed, and brings the rest of the page.
  const LAND = CRANE + 0.95;
  tl.add(() => stage.impact(stage.width / 2, stage.height * 0.5, 1.5), LAND)
    .to(ui, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", stagger: 0.06 }, LAND);

  return {
    skip() {
      if (over) return;
      tl.kill();
      if (stage.title?.plane !== name.plane) {
        pan.y = NAME;
        enter(name, NAME);
        look.carve = 0;
      }
      tremor.k = 0;
      const quick = gsap.timeline({ onUpdate: follow, onComplete: rest });
      quick
        .to(pan, { y: NAME, duration: 0.5, ease: "power3.out" }, 0)
        .to(name.letters, { drop: 0, sand: 0, duration: 0.45, ease: "power3.out" }, 0)
        .to(look, { gust: 0, pour: 0, carve: 0, duration: 0.3 }, 0);
      settle(quick, stage, 0, 0.5, "power3.out");
      gsap.to(ui, {
        opacity: 1,
        y: 0,
        duration: 0.4,
        ease: "power2.out",
        overwrite: true,
        clearProps: "opacity,transform",
      });
      finish();
    },
    kill() {
      // Skipped or finished: what is left takes care of itself.
      if (over) return;
      over = true;
      tl.kill();
      stage.use(name);
      rest();
      gsap.set(ui, { clearProps: "opacity,transform" });
    },
  };
}
