"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Copy } from "lucide-react";
import { EMAIL, GITHUB, LINKEDIN, SOURCE } from "../../data/links";
import { useLocale } from "../../i18n/LocaleProvider";
import { SandTitle } from "../motion/SandTitle";

/** The address, as large as fits, and a button for who would rather paste it. */
function Email() {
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
  return (
    <div className="contact-email">
      <a href={`mailto:${EMAIL}`} aria-label={`${t.contact.write}: ${EMAIL}`} dir="ltr">
        {EMAIL}
      </a>
      <button type="button" className="pill" onClick={copy}>
        {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
        <span role="status">
          {copied === null ? t.contact.copy : copied ? t.contact.copied : t.contact.copyFailed}
        </span>
      </button>
    </div>
  );
}

export function Contact() {
  const { t } = useLocale();
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <SandTitle id="contact-title" text={t.titles.contact} kind="written" />
      <div className="contact-card tinted">
        <p className="contact-line">{t.contact.line}</p>
        <Email />
        <ul className="contact-links">
          <li>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
              LinkedIn <ArrowUpRight size={26} aria-hidden="true" />
            </a>
          </li>
          <li>
            <a href={GITHUB} target="_blank" rel="noopener noreferrer">
              GitHub <ArrowUpRight size={26} aria-hidden="true" />
            </a>
          </li>
          <li>
            <Link href="/curriculum">
              {t.cta.cv} <ArrowRight size={26} aria-hidden="true" className="flip-rtl" />
            </Link>
          </li>
        </ul>
      </div>
      <footer className="footer">
        <span>Eneko Ruiz</span>
        <a href={SOURCE} target="_blank" rel="noopener noreferrer">
          {t.ui.siteCode}
        </a>
      </footer>
    </section>
  );
}
