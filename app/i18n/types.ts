import type { ProjectId } from "../data/showcase";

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
  /** What the opening says before the name: "Bienvenido", "soy". */
  welcome: readonly [string, string];
  nav: Record<"hero" | "work" | "experience" | "about" | "skills" | "contact", string>;
  /** The word in braces is set in the heavy face (lib/titles). */
  titles: Record<"work" | "github" | "experience" | "about" | "skills" | "contact", string>;
  cta: { work: string; contact: string; cv: string };
  projects: {
    explore: string;
    details: string;
    code: string;
    demo: string;
    prev: string;
    next: string;
    all: string;
    problem: string;
    madeWith: string;
    personal: string;
    university: string;
    client: string;
    loading: string;
    waking: string;
  };
  repos: { open: string; live: string; empty: string; updated: string; more: string; error: string };
  experience: { role: string; text: string; clients: string };
  about: {
    text: string;
    ci: string;
    /** Vitest, Playwright, CodeQL, Gitleaks, npm audit. */
    steps: readonly string[];
    /** Basque, Spanish, English. */
    spoken: readonly string[];
    certificates: string;
    sand: string;
    play: string;
  };
  /** Backend, frontend, systems, data, AI. */
  skills: { areas: readonly string[]; hint: string };
  contact: {
    line: string;
    write: string;
    connect: string;
    profile: string;
    copy: string;
    copied: string;
    copyFailed: string;
  };
  ui: {
    skip: string;
    navigation: string;
    openMenu: string;
    close: string;
    back: string;
    newTab: string;
    siteCode: string;
    search: string;
    searchPlaceholder: string;
    searchKeys: string;
    searchTouch: string;
    options: string;
    noResults: string;
    retry: string;
    goTo: string;
    language: string;
    searchLanguage: string;
    noLanguages: string;
    theme: string;
    motionPause: string;
    motionResume: string;
    tiltEnable: string;
    tiltEnabled: string;
    tiltTouch: string;
  };
  cv: { unavailable: string; fallback: string };
  lost: { title: string; text: string; home: string };
  cases: Record<ProjectId, CaseText>;
}
