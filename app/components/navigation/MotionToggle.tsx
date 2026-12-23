"use client";

import { Pause, Play } from "lucide-react";
import { useMotionPolicy } from "../../hooks/useMotionEnabled";
import { useLocale } from "../../i18n/LocaleProvider";

/** Pauses everything that moves. Only for this visit: a reload starts afresh. */
export function MotionToggle({ label = false }: { label?: boolean }) {
  const { t } = useLocale();
  const { allowed } = useMotionPolicy();
  const text = allowed ? t.ui.motionPause : t.ui.motionResume;
  const Icon = allowed ? Pause : Play;
  return (
    <button
      type="button"
      className="tool motion-toggle"
      data-motion-toggle
      aria-label={label ? undefined : text}
      title={label ? undefined : text}
      onClick={() =>
        window.dispatchEvent(
          new CustomEvent("portfolio-motion-changed", { detail: { enabled: !allowed, userInitiated: true } }),
        )
      }
    >
      <Icon size={18} aria-hidden="true" />
      {label && <span>{text}</span>}
    </button>
  );
}
