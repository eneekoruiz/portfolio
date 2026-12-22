"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Search, Menu as MenuIcon } from "lucide-react";
import { LangDD } from "../ui/LangDD";
import { ThemeToggle } from "../ui/ThemeToggle";
import { MotionToggle } from "../ui/MotionToggle";
import { useMagnetic } from "../../hooks/useMagnetic";
import type { Lang, Tx } from "../../types";
import { UI_COPY } from "../../data/interface-translations";

interface NavbarProps {
  t: Tx;
  lang: Lang;
  setLang: (l: Lang) => void;
  /** The opening is playing: the bar comes in with the rest of the hero. */
  intro: boolean;
  setCmd: (open: boolean) => void;
  setMenu: (open: boolean) => void;
  navInnerRef: React.RefObject<HTMLDivElement | null>;
  indRef: React.RefObject<HTMLDivElement | null>;
  onNavEnter: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  onNavContainerLeave: () => void;
}

export function Navbar({
  t,
  lang,
  setLang,
  intro,
  setCmd,
  setMenu,
  navInnerRef,
  indRef,
  onNavEnter,
  onNavContainerLeave,
}: NavbarProps) {
  const logoRef = useMagnetic<HTMLAnchorElement>({ strength: 0.15 });
  const shellRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  // On the hero the name is already the whole stage, so the bar leaves it
  // out; it rises into place once the big name has scrolled away. The slot
  // keeps its width, so links and controls never move.
  const [brandShown, setBrandShown] = useState(false);
  useEffect(() => {
    // Without the hero (no big name on the page) the observer reports the
    // fallback element as never intersecting, so the name shows at once.
    const name = document.querySelector("[data-sand-name]") ?? document.body;
    const observer = new IntersectionObserver(
      ([entry]) =>
        setBrandShown(
          entry.target === document.body ||
            (!entry.isIntersecting && entry.boundingClientRect.top < 0),
        ),
      { rootMargin: "-72px 0px 0px 0px" },
    );
    observer.observe(name);
    return () => observer.disconnect();
  }, []);
  useLayoutEffect(() => {
    const shell = shellRef.current;
    const nav = navInnerRef.current;
    const controls = controlsRef.current;
    const logo = logoRef.current;
    const menu = menuRef.current;
    const header = shell?.parentElement;
    if (!shell || !nav || !controls || !logo || !menu || !header) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const style = getComputedStyle(shell);
      const gap = parseFloat(style.columnGap) || 0;
      const controlGap = parseFloat(getComputedStyle(controls).columnGap) || 0;
      const controlsWidth =
        controls.offsetWidth -
        (menu.offsetWidth ? menu.offsetWidth + controlGap : 0);
      const available =
        shell.clientWidth -
        parseFloat(style.paddingLeft) -
        parseFloat(style.paddingRight) -
        logo.offsetWidth -
        controlsWidth -
        gap * 2;
      const compact = innerWidth < 768 || nav.scrollWidth > available;
      const value = String(compact);
      if (header.dataset.navCompact === value) return;
      header.dataset.navCompact = value;
      nav.inert = compact;
      if (compact) nav.setAttribute("aria-hidden", "true");
      else nav.removeAttribute("aria-hidden");
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    const observer = new ResizeObserver(queue);
    [shell, nav, controls, logo, ...nav.querySelectorAll("a")].forEach(
      (element) => observer.observe(element),
    );
    measure();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      delete header.dataset.navCompact;
      nav.inert = false;
      nav.removeAttribute("aria-hidden");
    };
  }, [lang, navInnerRef, logoRef]);
  return (
    <header
      className="fixed top-3 left-1/2 z-[100] -translate-x-1/2 w-[calc(100dvw-2rem)] max-w-[940px]"
      data-cinematic={intro ? "" : undefined}
      data-noprint
    >
      <div
        ref={shellRef}
        data-cine-ui
        data-bare={!brandShown}
        className="flex items-center justify-between gap-2 md:gap-4 px-3 md:px-5 py-[.62rem] rounded-full glass-hud"
      >
        <a
          ref={logoRef}
          href="#hero"
          data-shown={brandShown}
          inert={!brandShown}
          aria-hidden={!brandShown || undefined}
          className="navbar-brand n-el font-black text-[1rem] tracking-[-0.8px] text-ink no-underline shrink-0"
        >
          <span className="hidden min-[380px]:inline-flex">
            {"Eneko".split("").map((ch, i) => (
              <span key={i} className="navbar-brand-char" style={{ "--i": i } as React.CSSProperties}>
                {ch}
              </span>
            ))}
          </span>
          <span className="inline-flex min-[380px]:hidden">
            <span className="navbar-brand-char">E</span>
          </span>
        </a>

        <nav
          ref={navInnerRef}
          aria-label={UI_COPY[lang].navigation}
          className="navbar-links hidden md:flex w-max shrink-0 items-center relative gap-1"
          onMouseLeave={onNavContainerLeave}
        >
          <div
            ref={indRef}
            className="nav-ind absolute top-0 left-0 h-9 bg-black/5 dark:bg-white/10 rounded-full opacity-0"
            aria-hidden="true"
          />
          {[0, 2, 6, 3, 1, 5].map((i) => (
            <NavItem
              key={t.hrefs[i]}
              link={t.menu[i]}
              href={t.hrefs[i]}
              onEnter={onNavEnter}
            />
          ))}
        </nav>

        <div
          ref={controlsRef}
          className="n-el flex items-center gap-2 shrink-0"
        >
          <LangDD lang={lang} setLang={setLang} />
          <ThemeToggle />
          <MotionToggle />
          <button
            onClick={() => setCmd(true)}
            data-command-trigger
            aria-label={UI_COPY[lang].search}
            title={`${UI_COPY[lang].search} (⌘K)`}
            className="w-9 h-9 flex items-center justify-center border border-black/10 dark:border-white/10 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
          >
            <Search size={14} />
          </button>
          <button
            ref={menuRef}
            onClick={() => setMenu(true)}
            aria-label={UI_COPY[lang].openMenu}
            className="navbar-menu-trigger md:hidden w-9 h-9 flex items-center justify-center border border-black/10 dark:border-white/10 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
          >
            <MenuIcon size={16} />
          </button>
        </div>
      </div>
    </header>
  );
}

function NavItem({
  link,
  href,
  onEnter,
}: {
  link: string;
  href: string;
  onEnter: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  const ref = useMagnetic<HTMLAnchorElement>({ strength: 0.2 });
  return (
    <a
      ref={ref}
      href={href}
      className="n-el relative z-[1] shrink-0 whitespace-nowrap text-[13px] font-semibold text-lead no-underline px-[14px] py-[7px] group transition-transform duration-200"
      onMouseEnter={onEnter}
    >
      <span className="relative overflow-hidden block">
        <span className="block transition-transform duration-400 ease-expo group-hover:-translate-y-full">
          {link}
        </span>
        <span className="absolute top-0 left-0 block translate-y-full transition-transform duration-400 ease-expo group-hover:translate-y-0 text-ink">
          {link}
        </span>
      </span>
    </a>
  );
}
