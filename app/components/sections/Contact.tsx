"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, FileText, Github, Linkedin, Mail, type LucideIcon } from "lucide-react";
import { EMAIL, GITHUB, LINKEDIN, SOURCE } from "../../data/links";
import { useLocale } from "../../i18n/LocaleProvider";
import { onFirstSight } from "../../lib/first-sight";
import { SandTitle } from "../motion/SandTitle";

interface ChannelProps {
  name: string;
  /** What it says in large. */
  value: string;
  href: string;
  icon: LucideIcon;
  /** Its colour: the logo, the arrow and the line when it lights up. */
  color: string;
  /** The text on that colour. */
  on?: string;
  /** For a screen reader, instead of the name. */
  label?: string;
  children?: ReactNode;
}

/**
 * One way to reach me, a whole line of the page wide. It comes in under a
 * curtain of its own colour, the first time it is seen.
 */
function Channel({ name, value, href, icon: Icon, color, on = "#fff", label = name, children }: ChannelProps) {
  const address = value === EMAIL;
  const away = href.startsWith("https:");
  const line = useRef<HTMLLIElement>(null);
  useEffect(() => {
    const el = line.current;
    if (el) return onFirstSight(el, 0.97, () => el.setAttribute("data-seen", ""));
  }, []);
  return (
    <li ref={line} className="channel" style={{ "--channel": color, "--on": on } as CSSProperties}>
      <Link
        href={href}
        className="channel-link"
        aria-label={value.startsWith(name) ? value : `${label}: ${value}`}
        {...(away ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        <span className="channel-name">
          <span className="channel-icon">
            <Icon size={20} aria-hidden="true" />
          </span>
          {name}
        </span>
        <span className="channel-value" data-address={address ? "" : undefined} dir={away || address ? "ltr" : undefined}>
          {value}
        </span>
      </Link>
      {children}
      <span className="channel-arrow" aria-hidden="true">
        <ArrowUpRight size={22} />
      </span>
    </li>
  );
}

/** For who would rather paste the address than open their mail. */
function CopyEmail() {
  const { t } = useLocale();
  const [copied, setCopied] = useState<boolean | null>(null);
  useEffect(() => {
    if (copied === null) return;
    const timer = setTimeout(() => setCopied(null), 3000);
    return () => clearTimeout(timer);
  }, [copied]);
  const copy = () =>
    navigator.clipboard.writeText(EMAIL).then(
      () => setCopied(true),
      () => setCopied(false),
    );
  const Icon = copied ? Check : Copy;
  return (
    <button type="button" className="channel-copy" onClick={copy}>
      <Icon size={17} aria-hidden="true" />
      <span role="status">{copied === null ? t.contact.copy : copied ? t.contact.copied : t.contact.copyFailed}</span>
    </button>
  );
}

/** Hello in the three languages I speak, each in one of the faces of the cover. */
const HELLO = [
  { word: "Hola", lang: "es", face: "serif" },
  { word: "Kaixo", lang: "eu", face: "stone" },
  { word: "Hello", lang: "en", face: "mono" },
] as const;

export function Contact() {
  const { t } = useLocale();
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <SandTitle id="contact-title" text={t.titles.contact} />
      <div className="contact-body">
        <div className="contact-head">
          <p className="contact-line">{t.contact.line}</p>
          <ul className="contact-hello">
            {HELLO.map(({ word, lang, face }, i) => (
              <li key={lang}>
                <span lang={lang} dir="ltr" className="project-name" data-face={face}>
                  <span>{word}</span>
                </span>
                {t.contact.spoken[i]}
              </li>
            ))}
          </ul>
        </div>
        <ul className="channels">
          <Channel
            name="Email"
            value={EMAIL}
            href={`mailto:${EMAIL}`}
            icon={Mail}
            color="#c5221f"
            label={t.contact.write}
          >
            <CopyEmail />
          </Channel>
          <Channel name="LinkedIn" value="in/eneekoruiz" href={LINKEDIN} icon={Linkedin} color="#0a66c2" />
          <Channel name="GitHub" value="eneekoruiz" href={GITHUB} icon={Github} color="#8250df" />
          <Channel name="CV" value={t.cta.cv} href="/curriculum" icon={FileText} color="#e8420f" on="#111317" />
        </ul>
      </div>
      <footer className="footer">
        <span>Eneko Ruiz</span>
        <Link href="/lab">{t.lab.title}</Link>
        <a href={SOURCE} target="_blank" rel="noopener noreferrer">
          {t.ui.siteCode}
        </a>
      </footer>
    </section>
  );
}
