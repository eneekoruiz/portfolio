import type { OwnedId, ProjectId } from "../data/showcase";

/** A heading and the short paragraph under it. */
export interface Passage {
  title: string;
  text: string;
}

/** What a project's card and case study say. */
export interface CaseText {
  /** What it is, in one line. */
  line: string;
  problem: string;
  how: Passage;
  detail: Passage;
  result: Passage;
}

/**
 * Every word of the site in one language. Plain data: the server hands the
 * visitor's language to the page and the browser only downloads another one
 * when it is chosen.
 */
export interface Dictionary {
  role: string;
  /** Who I am in two sentences, for search engines and shared links. */
  bio: string;
  /** What the opening says before the name: "Bienvenido", "soy". */
  welcome: readonly [string, string];
  nav: Record<"hero" | "work" | "experience" | "skills" | "contact", string>;
  /** The word in braces is set in the heavy face (lib/titles). */
  titles: Record<"work" | "github" | "experience" | "skills" | "contact", string>;
  cta: { work: string; contact: string; cv: string };
  projects: {
    explore: string;
    details: string;
    code: string;
    demo: string;
    prev: string;
    next: string;
    problem: string;
    personal: string;
    university: string;
    client: string;
    loading: string;
    waking: string;
  };
  repos: { open: string; live: string; empty: string; more: string; error: string };
  experience: {
    role: string;
    when: string;
    text: string;
    degree: Passage & { when: string };
    clients: string;
    clientsWhen: string;
  };
  /** What every change to Recordatorios goes through, in its case study. */
  strings: { title: string; text: string };
  /** Contras, before and after its redesign. */
  redesign: Passage & { before: string; now: string };
  cipher: { title: string; text: string; label: string };
  checks: {
    title: string;
    /** Vitest, Playwright, CodeQL, Gitleaks, npm audit. */
    steps: readonly string[];
    /** What tapping the hourglass does. */
    turn: string;
  };
  /** Backend, frontend, systems, AI. */
  skills: { areas: readonly string[]; hint: string };
  contact: {
    line: string;
    /** Spanish, Basque, English. */
    spoken: readonly string[];
    write: string;
    copy: string;
    copied: string;
    copyFailed: string;
  };
  ui: {
    skip: string;
    skipIntro: string;
    navigation: string;
    openMenu: string;
    close: string;
    back: string;
    newTab: string;
    siteCode: string;
    search: string;
    noResults: string;
    language: string;
    theme: string;
    motionPause: string;
    motionResume: string;
  };
  /** The sand to play with (/lab). */
  lab: { title: string; word: string; write: string; wind: string; hint: string };
  cv: { unavailable: string; fallback: string };
  lost: { title: string; home: string };
  /** Projects called by what they are: the name on them is their owner's. */
  names: Record<OwnedId, string>;
  cases: Record<ProjectId, CaseText>;
}
