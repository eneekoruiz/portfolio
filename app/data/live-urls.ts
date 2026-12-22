/**
 * Published deployments of the projects, by repository name (lowercase).
 * The case study links to them, and the GitHub activity offers them next to
 * the repository when GitHub itself has no homepage set.
 */
export const LIVE_URLS: Record<string, string | null> = {
  salon: "https://agpeluqueria.vercel.app",
  recordatorios: "https://recordatorios-delta.vercel.app",
  passwordmanager: "https://passwordmanager-alpha.vercel.app",
  regla: "https://ayudandonos.vercel.app",
  "who-are-ya-backend": "https://who-are-ya-backend.onrender.com",
  tabs: "https://tabsandchords.vercel.app",
  rides24ofiziala: null, // a Java desktop app: no deployment, it has a video
  nutricion: "https://albarogado.vercel.app",
  deportista: "https://mugituzfit.vercel.app",
  eventos: "https://revista-omega.vercel.app",
  disenadora: "https://portfolio-nayla-one.vercel.app",
};

/**
 * Deployments that let another site frame them. The rest answer
 * X-Frame-Options: DENY (or frame-ancestors 'none'), so the case study opens
 * them in a new tab instead of showing an empty frame. Keep in step with
 * frame-src in proxy.ts.
 */
export const EMBEDDABLE_ORIGINS = new Set([
  "https://agpeluqueria.vercel.app", // frame-ancestors lists this portfolio
  "https://albarogado.vercel.app",
  "https://who-are-ya-backend.onrender.com",
  "https://revista-omega.vercel.app",
  "https://portfolio-nayla-one.vercel.app",
]);

export function canEmbed(url: string | null | undefined): boolean {
  if (!url) return false;
  try {
    return EMBEDDABLE_ORIGINS.has(new URL(url).origin);
  } catch {
    return false;
  }
}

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
