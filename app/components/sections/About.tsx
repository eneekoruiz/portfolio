"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Tx } from "../../types";
import { useMotionEnabled } from "../../hooks/useMotionEnabled";
import { useSpringHover } from "../../hooks/useSpringHover";
import { SectionFrame } from "./SectionFrame";

import { MaskedCopy } from "../motion/MaskedCopy";

/**
 * The manifesto reads as one lead sentence and a few short claims
 * ("Backend sólido. Frontend que se siente bien. Sin dogmas."). Split it so
 * the claims can stand on their own lines; languages that join them with
 * commas keep the single paragraph.
 */
function splitManifesto(text: string) {
  const parts = text
    .split(/(?<=[.。!?؟])\s*/u)
    .map((part) => part.trim())
    .filter(Boolean);
  if (parts.length < 3) return { lead: text, claims: [] as string[] };
  return { lead: parts[0], claims: parts.slice(1) };
}

export function About({ t }: { t: Tx }) {
  const motion = useMotionEnabled();
  const { lead, claims } = splitManifesto(t.mf);
  const linkRef = useSpringHover<HTMLAnchorElement>(motion);

  return (
    <SectionFrame id="about" index="02" label={t.abLb} title={t.abH}>
      <div className="about-composition relative z-10 grid">
        <div data-section-reveal className="about-body relative">
          {/* With the claims on their own lines the lead sentence is filler:
              keep it only where the language has no claims to show. */}
          {claims.length === 0 && (
            <p className="about-copy max-w-3xl text-pretty font-medium tracking-[-0.025em] text-ink relative z-10">
              <MaskedCopy text={lead} enabled={motion} />
            </p>
          )}
          {claims.length > 0 && (
            <ul className="about-claims relative z-10" role="list">
              {claims.map((claim) => (
                <li key={claim} className="about-claim text-ink">
                  {claim.replace(/[.。]$/u, "")}
                </li>
              ))}
            </ul>
          )}
          <Link
            ref={linkRef}
            href="/curriculum"
            className="about-cv materia-button relative z-10 border border-ink/20 bg-page/90 text-ink"
          >
            {t.ctaCv}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>

      </div>
    </SectionFrame>
  );
}
