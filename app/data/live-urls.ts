/**
 * Published deployments of the projects, by repository name (lowercase).
 * The case study links to them, and the GitHub activity offers them next to
 * the repository when GitHub itself has no homepage set.
 */
export const LIVE_URLS: Record<string, string | null> = {
  "ana-peluquera": "https://agpeluqueria.vercel.app",
  recordatorios: "https://recordatorios-delta.vercel.app",
  passwordmanager: "https://passwordmanager-alpha.vercel.app",
  regla: "https://ayudandonos.vercel.app",
  "who-are-ya-backend": "https://who-are-ya-backend.onrender.com",
  "pke-web": null,
  rides24ofiziala: null,
  "spotshare-parking": null,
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
