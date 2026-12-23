import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import type { ReactNode } from "react";
import { IntroProvider } from "./components/IntroProvider";
import { DemoProvider } from "./components/showcase/Demo";
import { JourneyProvider } from "./components/showcase/JourneyProvider";
import { ClientThemeProvider } from "./components/ui/ClientThemeProvider";
import { ConsoleNote } from "./components/ui/ConsoleNote";
import { CustomCursor } from "./components/ui/CustomCursor";
import { SkipLink } from "./components/ui/SkipLink";
import { dirOf } from "./i18n/config";
import { LocaleProvider } from "./i18n/LocaleProvider";
import { getLocale } from "./i18n/server";
import { CV } from "./data/links";
import { jsonLd, siteMetadata } from "./lib/metadata";
import "./styles/globals.css";
import "./styles/fonts.css";
import "./styles/hero.css";
import "./styles/nav.css";
import "./styles/overture.css";
import "./styles/titles.css";
import "./styles/showcase.css";
import "./styles/sections.css";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getLocale();
  return siteMetadata(lang, t);
}

export const viewport: Viewport = { themeColor: "#f2efe8", colorScheme: "light dark" };

/**
 * Before the first paint: little memory, or ?lite=1, loads the site without
 * its heavy scenes, and whoever asked for less movement gets none. A link to
 * a section skips the opening and is there at once, without the ride down.
 */
const FIRST = `
(function () {
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  try {
    if (new URLSearchParams(location.search).get("lite") === "1") localStorage.setItem("lite", "1");
    if (localStorage.getItem("lite") === "1" || navigator.deviceMemory <= 1) still = window.__LITE = true;
  } catch (e) {}
  var root = document.documentElement;
  if (still) root.setAttribute("data-motion", "off");
  try {
    if (sessionStorage.getItem("portfolio-motion-enabled") === "false") still = true;
  } catch (e) {}
  var section = location.hash && location.hash !== "#hero";
  if (still || section || location.pathname !== "/") root.setAttribute("data-opening", "off");
  if (section) {
    root.style.scrollBehavior = "auto";
    addEventListener("load", function () {
      requestAnimationFrame(function () { root.style.scrollBehavior = ""; });
    });
  }
})();`;

/** Without JavaScript nothing waits for an entrance that will never come. */
const NO_SCRIPT = `
.cinematic-overture { display: none !important; }
[data-letter], [data-cine-ui] { opacity: 1 !important; transform: none !important; }`;

export default async function RootLayout({ children }: { children: ReactNode }) {
  const nonce = (await headers()).get("x-nonce") || "";
  const { lang, t } = await getLocale();

  return (
    <html lang={lang} dir={dirOf(lang)} data-motion="on" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {["roboto-flex-latin", "instrument-serif-italic"].map((font) => (
          <link
            key={font}
            rel="preload"
            href={`/fonts/${font}.woff2`}
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
        ))}
        <link rel="preconnect" href={CV} />
        <script
          nonce={nonce}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(lang, t)) }}
        />
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: FIRST }} />
        <noscript>
          <style nonce={nonce} dangerouslySetInnerHTML={{ __html: NO_SCRIPT }} />
        </noscript>
      </head>
      <body>
        <LocaleProvider lang={lang} dictionary={t}>
          <SkipLink />
          <ClientThemeProvider attribute="class" defaultTheme="system" enableSystem nonce={nonce}>
            <CustomCursor />
            <ConsoleNote />
            <IntroProvider>
              <DemoProvider>
                <JourneyProvider>{children}</JourneyProvider>
              </DemoProvider>
            </IntroProvider>
          </ClientThemeProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
