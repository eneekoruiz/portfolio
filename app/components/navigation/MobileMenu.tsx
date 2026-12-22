"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { SECTIONS } from "../../data/sections";
import { useBodyScrollLock } from "../../hooks/useBodyScrollLock";
import { useFocusTrap } from "../../hooks/useFocusTrap";
import { useLocale } from "../../i18n/LocaleProvider";
import { MotionToggle } from "./MotionToggle";
import { ThemeToggle } from "./ThemeToggle";

/** The menu on small screens: a sheet with the sections, set large. */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useLocale();
  const sheet = useFocusTrap(open);
  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <div
      ref={sheet}
      role="dialog"
      aria-modal="true"
      aria-label={t.ui.navigation}
      className="menu-sheet"
      data-open={open ? "" : undefined}
      inert={!open}
    >
      <button type="button" className="tool menu-sheet-close" aria-label={t.ui.close} onClick={onClose}>
        <X size={24} aria-hidden="true" />
      </button>
      <nav aria-label={t.ui.navigation}>
        {SECTIONS.map((id) => (
          <a key={id} href={`#${id}`} onClick={onClose}>
            {t.nav[id]}
          </a>
        ))}
      </nav>
      <div className="menu-sheet-tools">
        <ThemeToggle label />
        <MotionToggle label />
      </div>
    </div>
  );
}
