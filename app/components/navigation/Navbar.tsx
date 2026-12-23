"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { Menu, Search } from "lucide-react";
import { SECTIONS, type SectionId } from "../../data/sections";
import { useCurrentSection } from "../../hooks/useCurrentSection";
import { useLocale } from "../../i18n/LocaleProvider";
import { LanguagePicker } from "./LanguagePicker";
import { MotionToggle } from "./MotionToggle";
import { ThemeToggle } from "./ThemeToggle";

/** Whether the big name of the cover has already gone past the top. */
function usePastCover() {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const name = document.querySelector("[data-sand-name]");
    if (!name) return;
    const observer = new IntersectionObserver(
      ([entry]) => setPast(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { rootMargin: "-72px 0px 0px 0px" },
    );
    observer.observe(name);
    return () => observer.disconnect();
  }, []);
  return past;
}

interface NavbarProps {
  /** The opening is playing: the bar comes in with the rest of the cover. */
  intro: boolean;
  onMenu: () => void;
  onSearch: () => void;
}

/**
 * The bar. Over the cover it is only links on the sand, without a name (the
 * whole screen says it); past it, it becomes a bar and the name comes up.
 */
export function Navbar({ intro, onMenu, onSearch }: NavbarProps) {
  const { lang, t } = useLocale();
  const past = usePastCover();
  const current = useCurrentSection();
  const [over, setOver] = useState<SectionId | null>(null);
  const [compact, setCompact] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const links = useRef<HTMLElement>(null);
  const mark = useRef<HTMLSpanElement>(null);

  // Some languages need more room than there is: then the menu button.
  useLayoutEffect(() => {
    const shell = bar.current;
    const nav = links.current;
    if (!shell || !nav) return;
    const measure = () => {
      const ends = Array.from(shell.children).filter((el) => el !== nav) as HTMLElement[];
      const room = shell.clientWidth - ends.reduce((sum, el) => sum + el.offsetWidth, 0) - 72;
      setCompact(nav.scrollWidth > room);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(shell);
    observer.observe(nav);
    measure();
    return () => observer.disconnect();
  }, [lang]);

  // One mark for the row: it slides to the link under the mouse and goes
  // back to the section on screen.
  useLayoutEffect(() => {
    const link = links.current?.querySelector<HTMLElement>(`[href="#${over ?? current}"]`);
    if (!link || !mark.current) return;
    mark.current.style.width = `${link.offsetWidth}px`;
    mark.current.style.transform = `translateX(${link.offsetLeft}px)`;
  }, [over, current, lang, compact]);

  return (
    <header className="navbar" data-cinematic={intro ? "" : undefined}>
      <div
        ref={bar}
        className="navbar-bar"
        data-cine-ui
        data-bare={past ? undefined : ""}
        data-compact={compact ? "" : undefined}
      >
        <a
          href="#hero"
          dir="ltr"
          className="navbar-brand"
          aria-label="Eneko Ruiz"
          data-shown={past}
          inert={!past}
        >
          {Array.from("Eneko", (letter, i) => (
            <span key={i} aria-hidden="true" style={{ "--i": i } as CSSProperties}>
              {letter}
            </span>
          ))}
        </a>
        <nav
          ref={links}
          className="navbar-links"
          aria-label={t.ui.navigation}
          inert={compact}
          onPointerLeave={() => setOver(null)}
        >
          <span ref={mark} className="navbar-mark" aria-hidden="true" />
          {SECTIONS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={current === id ? "location" : undefined}
              onPointerEnter={() => setOver(id)}
            >
              {t.nav[id]}
            </a>
          ))}
        </nav>
        <div className="navbar-tools">
          <LanguagePicker />
          <ThemeToggle />
          <MotionToggle />
          <button
            type="button"
            className="tool"
            data-command-trigger
            aria-label={t.ui.search}
            title={`${t.ui.search} (⌘K)`}
            onClick={onSearch}
          >
            <Search size={18} aria-hidden="true" />
          </button>
          <button type="button" className="tool navbar-menu-trigger" aria-label={t.ui.openMenu} onClick={onMenu}>
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
