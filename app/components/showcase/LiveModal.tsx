"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, X } from "lucide-react";
import { PROJECTS, wakeGame, type ProjectId } from "../../data/showcase";
import { useScrollLock } from "../../hooks/useScrollLock";
import { useFocusTrap } from "../../hooks/useFocusTrap";
import { useMotionEnabled } from "../../hooks/useMotionEnabled";
import { useLocale } from "../../i18n/LocaleProvider";
import { projectName } from "../../lib/project-name";
import { ProjectName } from "./ProjectName";

/** How long a product may take before we say why it is slow. */
const SLOW_MS = 2500;
/** Some pages never tell the frame they have finished. */
const GIVE_UP_MS = 9000;

/**
 * The published product, running inside the portfolio. It grows out of the
 * screen it was opened from and goes back into it.
 */
export function LiveModal({
  id,
  origin,
  onClose,
}: {
  id: ProjectId;
  /** The screen it grows from. */
  origin: DOMRect | null;
  onClose: () => void;
}) {
  const { t } = useLocale();
  const { site, tone } = PROJECTS[id];
  const name = projectName(id, t);
  const motion = useMotionEnabled();
  const dialog = useFocusTrap(true);
  const [loaded, setLoaded] = useState(false);
  const [slow, setSlow] = useState(false);
  const closing = useRef(false);
  useScrollLock(true);

  /** The dialog squeezed into the screen it came from. */
  const folded = useCallback((): Keyframe => {
    if (!origin) return { opacity: 0, transform: "translateY(24px)" };
    return {
      opacity: 0,
      transform: `translate(${origin.left + origin.width / 2 - innerWidth / 2}px, ${
        origin.top + origin.height / 2 - innerHeight / 2
      }px) scale(${origin.width / innerWidth}, ${origin.height / innerHeight})`,
    };
  }, [origin]);

  const close = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    const el = dialog.current;
    if (!motion || !el) return onClose();
    el.animate([{ opacity: 1, transform: "none" }, folded()], {
      duration: 320,
      easing: "cubic-bezier(.5, 0, .75, 0)",
      fill: "forwards",
    }).onfinish = onClose;
  }, [dialog, folded, motion, onClose]);

  const entered = useRef(false);
  useLayoutEffect(() => {
    if (entered.current || !motion) return;
    entered.current = true;
    dialog.current?.animate([folded(), { opacity: 1, offset: 0.35 }, { opacity: 1, transform: "none" }], {
      duration: 560,
      easing: "cubic-bezier(.16, 1, .3, 1)",
    });
  }, [dialog, folded, motion]);

  useEffect(() => {
    if (id === "who-are-ya-backend") wakeGame();
    const say = setTimeout(() => setSlow(true), SLOW_MS);
    const show = setTimeout(() => setLoaded(true), id === "who-are-ya-backend" ? 75_000 : GIVE_UP_MS);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(say);
      clearTimeout(show);
      window.removeEventListener("keydown", onKey);
    };
  }, [id, close]);

  if (!site) return null;
  return createPortal(
    <div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label={name}
      className="live-modal"
      style={{ "--tone": tone } as CSSProperties}
    >
      <header className="live-modal-bar">
        <p>{name}</p>
        <a href={site} target="_blank" rel="noopener noreferrer">
          <span>{t.ui.newTab}</span>
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
        <button type="button" onClick={close} aria-label={t.ui.close}>
          <X size={22} aria-hidden="true" />
        </button>
      </header>
      <div className="live-modal-screen">
        <iframe
          src={site}
          title={name}
          allow="fullscreen; clipboard-write; autoplay; microphone; screen-wake-lock; midi"
          onLoad={() => setLoaded(true)}
        />
        <div className="live-modal-wait tinted" data-gone={loaded ? "" : undefined} role="status">
          <ProjectName id={id} as="p" />
          <p>{slow && id === "who-are-ya-backend" ? t.projects.waking : t.projects.loading}</p>
        </div>
      </div>
    </div>,
    document.body,
  );
}
