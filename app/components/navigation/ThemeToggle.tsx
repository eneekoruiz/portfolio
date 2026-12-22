"use client";

import { useRef } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useMotionEnabled } from "../../hooks/useMotionEnabled";
import { useLocale } from "../../i18n/LocaleProvider";

/**
 * Light or dark. The other theme opens from the button in a growing circle
 * (a view transition), where the browser knows how to do that.
 */
export function ThemeToggle({ label = false }: { label?: boolean }) {
  const { setTheme, resolvedTheme } = useTheme();
  const { t } = useLocale();
  const motion = useMotionEnabled();
  const running = useRef<ViewTransition | null>(null);

  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    running.current?.skipTransition();
    if (!motion || !document.startViewTransition) {
      setTheme(next);
      return;
    }
    const button = event.currentTarget.getBoundingClientRect();
    const x = button.left + button.width / 2;
    const y = button.top + button.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const transition = document.startViewTransition(() => flushSync(() => setTheme(next)));
    running.current = transition;
    transition.ready
      .then(() =>
        document.documentElement.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 650, easing: "cubic-bezier(.16, 1, .3, 1)", pseudoElement: "::view-transition-new(root)" },
        ),
      )
      .catch(() => {
        /* Skipped by a second click: the theme has changed all the same. */
      });
  };

  return (
    <button type="button" className="tool theme-toggle" aria-label={label ? undefined : t.ui.theme} onClick={toggle}>
      {/* Both are in the page and the theme's class picks one: no guess, no blink. */}
      <Sun size={19} aria-hidden="true" className="dark:hidden" />
      <Moon size={18} aria-hidden="true" className="hidden dark:block" />
      {label && <span>{t.ui.theme}</span>}
    </button>
  );
}
