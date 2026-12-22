"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown } from "lucide-react";
import { useBodyScrollLock } from "../../hooks/useBodyScrollLock";
import { useFocusTrap } from "../../hooks/useFocusTrap";
import { LANG_LABELS, LANGS } from "../../i18n/config";
import { useLocale } from "../../i18n/LocaleProvider";

/** Every language by its own name, over a veil that quiets the page. */
function Panel({ top, edge, onClose }: { top: number; edge: number; onClose: () => void }) {
  const { lang, t, setLang } = useLocale();
  const panel = useFocusTrap(true);
  useBodyScrollLock(true);

  useEffect(() => {
    panel.current?.querySelector<HTMLElement>("[aria-current]")?.focus({ preventScroll: true });
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onClose);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onClose);
    };
  }, [panel, onClose]);

  return createPortal(
    <>
      <div className="veil" onClick={onClose} />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={t.ui.language}
        className="language-panel"
        data-language-picker
        style={{ "--top": `${top}px`, "--edge": `${edge}px` } as CSSProperties}
      >
        {LANGS.map((code) => (
          <button
            key={code}
            type="button"
            lang={code}
            aria-current={code === lang ? "true" : undefined}
            onClick={() => {
              setLang(code);
              onClose();
            }}
          >
            {LANG_LABELS[code]}
            {code === lang && <Check size={17} aria-hidden="true" />}
          </button>
        ))}
      </div>
    </>,
    document.body,
  );
}

export function LanguagePicker() {
  const { lang, t } = useLocale();
  const trigger = useRef<HTMLButtonElement>(null);
  const [place, setPlace] = useState<{ top: number; edge: number } | null>(null);
  const close = useRef(() => setPlace(null)).current;

  const open = () => {
    const button = trigger.current?.getBoundingClientRect();
    if (!button) return;
    const { dir, clientWidth } = document.documentElement;
    setPlace({ top: button.bottom + 14, edge: dir === "rtl" ? button.left : clientWidth - button.right });
  };

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className="tool language-trigger"
        data-language-trigger
        aria-label={`${t.ui.language}: ${LANG_LABELS[lang]}`}
        aria-haspopup="dialog"
        aria-expanded={place !== null}
        onClick={open}
      >
        <span dir="ltr">{lang.toUpperCase()}</span>
        <ChevronDown size={14} aria-hidden="true" />
      </button>
      {place && <Panel {...place} onClose={close} />}
    </>
  );
}
