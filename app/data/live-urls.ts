/**
 * Published deployments of the projects, by repository name (lowercase).
 * The case study links to them, and the GitHub activity offers them next to
 * the repository when GitHub itself has no homepage set.
 */
export const LIVE_URLS: Record<string, string | null> = {
  // Client work: the live site carries the client's name and phone, so the
  // portfolio shows anonymised captures instead of linking or embedding it.
  salon: null,
  recordatorios: "https://recordatorios-delta.vercel.app",
  passwordmanager: "https://passwordmanager-alpha.vercel.app",
  regla: "https://ayudandonos.vercel.app",
  "who-are-ya-backend": "https://who-are-ya-backend.onrender.com",
  rides24ofiziala: null,
  // Client sites show names, faces or phones: never linked from here.
  nutricion: null,
  deportista: null,
  eventos: null,
  disenadora: null,
};

/** A homepage worth linking: an absolute https URL, nothing else. */
export function safeHomepage(value: unknown): string | null {
  if (typeof value !== "string" || value.length > 300) return null;
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

/**
 * The game's backend sleeps on Render's free plan and takes about a minute to
 * start. Knock once per visit, early (projects in view, or its case study
 * opened), so it is awake by the time someone clicks through. The answer is
 * opaque and ignored; failures don't matter.
 */
let woke = false;
export function wakeSleepingDeployments() {
  if (woke || typeof window === "undefined") return;
  woke = true;
  const game = LIVE_URLS["who-are-ya-backend"];
  if (!game) return;
  fetch(`${game}/health`, { mode: "no-cors", cache: "no-store", keepalive: true }).catch(() => {});
}
