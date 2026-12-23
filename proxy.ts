import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { CV } from "./app/data/links";
import { PROJECTS } from "./app/data/showcase";

/**
 * Content Security Policy, with a new nonce on every request: only the
 * scripts Next.js signs with it run. Styles may be inline, because the
 * movement of the site writes them. In development React needs `eval`.
 */

/** The published projects and the CV open inside the site. */
const FRAMES = [CV, ...Object.values(PROJECTS).flatMap(({ site }) => site ?? [])];

/** Vercel's toolbar, on preview deployments. */
const TOOLBAR = "https://vercel.live https://*.vercel.live";
/** The script of next-themes that sets the theme before the first paint. */
const THEME_SCRIPT = "'sha256-n46vPwSWuMC0W703pBofImv82Z26xo4LXymv0E9caPk='";

const policy = (nonce: string) =>
  Object.entries({
    "default-src": "'self'",
    "script-src":
      process.env.NODE_ENV === "development"
        ? `'self' 'unsafe-inline' 'unsafe-eval' ${TOOLBAR}`
        : `'self' 'nonce-${nonce}' ${THEME_SCRIPT} ${TOOLBAR}`,
    "style-src": "'self' 'unsafe-inline'",
    "img-src": "'self' blob: data:",
    "font-src": "'self'",
    // The game's server sleeps: the page knocks before anybody opens it.
    "connect-src": `'self' ${PROJECTS["who-are-ya-backend"].site} ${TOOLBAR}`,
    "frame-src": `'self' https://vercel.live ${FRAMES.join(" ")}`,
    "media-src": "'self'",
    "object-src": "'none'",
    "base-uri": "'self'",
    "form-action": "'self'",
    "frame-ancestors": "'none'",
    "upgrade-insecure-requests": "",
  })
    .map(([directive, sources]) => `${directive} ${sources}`.trim())
    .join("; ");

export function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const csp = policy(nonce);
  // The root layout reads the nonce; Next.js takes it from the policy.
  const headers = new Headers(request.headers);
  headers.set("x-nonce", nonce);
  headers.set("Content-Security-Policy", csp);
  const response = NextResponse.next({ request: { headers } });
  response.headers.set("Content-Security-Policy", csp);
  return response;
}

export const config = {
  matcher: [
    {
      source: "/((?!api|_next/static|_next/image|favicon.ico).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
