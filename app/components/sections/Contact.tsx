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
/** When and where: one plain line, in every language of the site. */
const AVAILABILITY: Record<Lang, string> = {
  es: "Disponible para prácticas desde marzo de 2027 · Donostia o remoto",
  en: "Available for internships from March 2027 · Donostia or remote",
  eu: "Praktiketarako prest 2027ko martxotik aurrera · Donostia edo urrutitik",
  fr: "Disponible en stage à partir de mars 2027 · Donostia ou à distance",
  it: "Disponibile per tirocini da marzo 2027 · Donostia o da remoto",
  de: "Ab März 2027 für ein Praktikum verfügbar · Donostia oder remote",
  pt: "Disponível para estágio a partir de março de 2027 · Donostia ou remoto",
  ca: "Disponible per a pràctiques des de març de 2027 · Donostia o en remot",
  gl: "Dispoñible para prácticas desde marzo de 2027 · Donostia ou en remoto",
  ja: "2027年3月からインターン可能 · ドノスティア またはリモート",
  zh: "2027年3月起可实习 · 多诺斯蒂亚或远程",
  ar: "متاح للتدريب بدءًا من مارس 2027 · دونوستيا أو عن بُعد",
  ru: "Готов к стажировке с марта 2027 · Доностия или удалённо",
  ko: "2027년 3월부터 인턴 가능 · 도노스티아 또는 원격",
  hi: "मार्च 2027 से इंटर्नशिप के लिए उपलब्ध · डोनोस्टिया या रिमोट",
  tr: "Mart 2027'den itibaren staja hazır · Donostia veya uzaktan",
  nl: "Beschikbaar voor een stage vanaf maart 2027 · Donostia of op afstand",
  sv: "Tillgänglig för praktik från mars 2027 · Donostia eller på distans",
  pl: "Dostępny na praktyki od marca 2027 · Donostia lub zdalnie",
  vi: "Sẵn sàng thực tập từ tháng 3/2027 · Donostia hoặc từ xa",
};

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
        <p className="mt-4 inline-flex items-center gap-2.5 rounded-full border border-emerald-600/20 bg-emerald-500/[0.07] px-4 py-2 text-sm font-semibold text-emerald-800 dark:text-emerald-300">
          <span className="contact-pulse h-2 w-2 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
          {AVAILABILITY[lang] ?? AVAILABILITY.en}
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
