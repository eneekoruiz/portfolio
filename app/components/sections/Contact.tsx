"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  type LucideIcon,
} from "lucide-react";
import type { Lang, Tx } from "../../types";
import { SectionFrame } from "./SectionFrame";
import { UI_COPY } from "../../data/interface-translations";
import { triggerTectonicImpact } from "../../lib/tectonic";

const EMAIL = "eneekoruiz@gmail.com";
/** When and where: one plain line, in every language of the site. */
const AVAILABILITY: Record<Lang, string> = {
  es: "Disponible para un puesto junior desde marzo de 2027 · Donostia o remoto",
  en: "Available for a junior role from March 2027 · Donostia or remote",
  eu: "Junior lanpostu baterako prest 2027ko martxotik aurrera · Donostia edo urrutitik",
  fr: "Disponible pour un poste junior à partir de mars 2027 · Donostia ou à distance",
  it: "Disponibile per una posizione junior da marzo 2027 · Donostia o da remoto",
  de: "Ab März 2027 für eine Junior-Stelle verfügbar · Donostia oder remote",
  pt: "Disponível para uma posição júnior a partir de março de 2027 · Donostia ou remoto",
  ca: "Disponible per a una posició júnior des de març de 2027 · Donostia o en remot",
  gl: "Dispoñible para unha posición junior desde marzo de 2027 · Donostia ou en remoto",
  ja: "2027年3月からジュニア職で勤務可能 · ドノスティア またはリモート",
  zh: "2027年3月起可入职初级岗位 · 多诺斯蒂亚或远程",
  ar: "متاح لوظيفة مبتدئ بدءًا من مارس 2027 · دونوستيا أو عن بُعد",
  ru: "Готов к позиции junior с марта 2027 · Доностия или удалённо",
  ko: "2027년 3월부터 주니어 포지션 가능 · 도노스티아 또는 원격",
  hi: "मार्च 2027 से जूनियर भूमिका के लिए उपलब्ध · डोनोस्टिया या रिमोट",
  tr: "Mart 2027'den itibaren junior pozisyona hazır · Donostia veya uzaktan",
  nl: "Beschikbaar voor een juniorfunctie vanaf maart 2027 · Donostia of op afstand",
  sv: "Tillgänglig för en juniortjänst från mars 2027 · Donostia eller på distans",
  pl: "Dostępny na stanowisko junior od marca 2027 · Donostia lub zdalnie",
  vi: "Sẵn sàng cho vị trí junior từ tháng 3/2027 · Donostia hoặc từ xa",
};

/**
 * One channel: a full-width typographic line in the channel's own colour.
 * Its logo sits in a tinted badge; on hover the line fills with the colour.
 */
function ContactRow({
  label,
  value,
  href,
  icon: Icon,
  color,
  ink = "#ffffff",
  external = false,
  literal = false,
  ariaLabel,
  children,
}: {
  label: string;
  value: string;
  href: string;
  icon: LucideIcon;
  /** The channel's colour: badge, arrow, glow and hover fill. */
  color: string;
  /** Text colour on the filled line (dark on light fills). */
  ink?: string;
  external?: boolean;
  /** Show the value as written (an address reads badly in capitals). */
  literal?: boolean;
  ariaLabel: string;
  children?: ReactNode;
}) {
  const content = (
    <>
      <span className="contact-row-label">
        <span className="contact-row-icon" aria-hidden="true">
          <Icon size={20} strokeWidth={2} />
        </span>
        {label}
      </span>
      <span
        className={`contact-row-value${literal ? " contact-row-value--literal" : ""}`}
      >
        {value}
      </span>
    </>
  );
  const impact = (e: React.MouseEvent) =>
    triggerTectonicImpact(e.clientX, e.clientY, 1.1);
  return (
    <li
      className="contact-row"
      data-section-reveal
      style={{ "--row-color": color, "--row-ink": ink } as CSSProperties}
    >
      {href.startsWith("/") ? (
        <Link href={href} className="contact-row-link" aria-label={ariaLabel} onClick={impact}>
          {content}
        </Link>
      ) : (
        <a
          href={href}
          className="contact-row-link"
          aria-label={ariaLabel}
          onClick={impact}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {content}
        </a>
      )}
      <span className="contact-row-actions">
        {children}
        <span className="contact-row-arrow" aria-hidden="true">
          <ArrowUpRight size={22} strokeWidth={2.25} />
        </span>
      </span>
    </li>
  );
}

export function Contact({ t, lang = "es" }: { t: Tx; lang?: Lang }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const alive = useRef(true);
  const ui = UI_COPY[lang];

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const copy = async (e: React.MouseEvent) => {
    triggerTectonicImpact(e.clientX, e.clientY, 1.25);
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
      {/* One sentence that says when and where, then the channels as big
          typographic lines: no cards, no repeated address, nothing small. */}
      <p data-section-reveal className="contact-status">
        <span className="contact-pulse" aria-hidden="true" />
        {AVAILABILITY[lang] ?? AVAILABILITY.en}
      </p>

      <ul className="contact-list">
        <ContactRow
          label="Email"
          value={EMAIL}
          href={`mailto:${EMAIL}`}
          icon={Mail}
          color="#d93025"
          literal
          ariaLabel={`${ui.email}: ${EMAIL}`}
        >
          <button
            type="button"
            onClick={copy}
            className="contact-row-copy"
            aria-label={status === "copied" ? ui.copied : ui.copyEmail}
          >
            {status === "copied" ? (
              <Check size={16} aria-hidden="true" />
            ) : (
              <Copy size={16} aria-hidden="true" />
            )}
            <span className="contact-row-copy-text">
              {status === "copied" ? ui.copied.replace(/\.$/, "") : ui.copyEmail}
            </span>
          </button>
        </ContactRow>
        <ContactRow
          label="LinkedIn"
          value="in/eneekoruiz"
          href="https://linkedin.com/in/eneekoruiz"
          icon={Linkedin}
          color="#0a66c2"
          external
          ariaLabel={`${ui.connect}: LinkedIn`}
        />
        <ContactRow
          label="GitHub"
          value="eneekoruiz"
          href="https://github.com/eneekoruiz"
          icon={Github}
          color="#8250df"
          external
          ariaLabel={`${ui.profile}: GitHub`}
        />
        <ContactRow
          label="CV"
          value={t.ctaCv}
          href="/curriculum"
          icon={FileText}
          color="var(--ember)"
          ink="#111317"
          ariaLabel={t.ctaCv}
        />
      </ul>
      <p role="status" aria-live="polite" className="contact-copy-status">
        {status === "failed" ? ui.copyFailed : status === "copied" ? ui.copied : ""}
      </p>
    </SectionFrame>
  );
}
