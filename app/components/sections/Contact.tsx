"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from "lucide-react";
import type { Lang, Tx } from "../../types";
import { SectionFrame } from "./SectionFrame";
import { useSpringHover } from "../../hooks/useSpringHover";
import { useMotionEnabled } from "../../hooks/useMotionEnabled";
import { ContactTile } from "./ContactTile";
import { UI_COPY } from "../../data/interface-translations";
import { triggerTectonicImpact } from "../../lib/tectonic";

const EMAIL = "eneekoruiz@gmail.com";
export function Contact({ t, lang = "es" }: { t: Tx; lang?: Lang }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const alive = useRef(true);
  const motion = useMotionEnabled();
  const mailRef = useSpringHover<HTMLAnchorElement>(motion);
  const ui = UI_COPY[lang];

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const copy = async (e?: React.MouseEvent) => {
    if (e) triggerTectonicImpact(e.clientX, e.clientY, 1.25);
    else triggerTectonicImpact(undefined, undefined, 1.25);
    try {
      await navigator.clipboard.writeText(EMAIL);
      if (!alive.current) return;
      setStatus("copied");
    } catch {
      if (alive.current) setStatus("failed");
    }
    if (!alive.current) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <SectionFrame id="contact" index="05" label={t.coLb} title={t.coH}>
      {/* The address is the poster: huge, it fills with colour from the
          left under the pointer and copies itself on click. One sentence and
          one action beside it; the channels follow as tiles. */}
      <div data-section-reveal className="contact-intro">
        <p className="max-w-2xl text-pretty text-lg font-medium leading-relaxed tracking-[-0.015em] text-ink/80 md:text-2xl md:leading-snug">
          {t.coP}
        </p>
        <button
          type="button"
          onClick={copy}
          className="contact-address group mt-8 md:mt-12 block w-full text-left"
          aria-label={`${ui.copyEmail}: ${EMAIL}`}
        >
          <span className="contact-address-text" data-text={EMAIL}>
            {EMAIL}
          </span>
          <span className="contact-address-hint" aria-hidden="true">
            {status === "copied" ? <Check size={14} /> : <Copy size={14} />}
            {status === "copied" ? ui.copied : ui.copyEmail}
          </span>
        </button>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            ref={mailRef}
            href={`mailto:${EMAIL}`}
            className="materia-button contact-primary !min-h-12 !px-6"
          >
            <Mail size={16} aria-hidden="true" />
            {ui.email}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <p role="status" aria-live="polite" className="contact-copy-status text-sm text-lead">
            {status === "failed" ? ui.copyFailed : ""}
          </p>
        </div>
      </div>

      <div className="contact-tiles grid mt-8 md:mt-12">
        <ContactTile
          label="Gmail"
          value={EMAIL}
          action={ui.copyEmail}
          color="#d83c30"
          icon={status === "copied" ? Check : Mail}
          onClick={copy}
          motion={motion}
        />
        <ContactTile
          label="GitHub"
          value="github.com/eneekoruiz"
          action={ui.profile}
          color="#747a88"
          icon={Github}
          href="https://github.com/eneekoruiz"
          motion={motion}
        />
        <ContactTile
          label="LinkedIn"
          value="linkedin.com/in/eneekoruiz"
          action={ui.connect}
          color="#0077b5"
          icon={Linkedin}
          href="https://linkedin.com/in/eneekoruiz"
          motion={motion}
        />
      </div>
    </SectionFrame>
  );
}
