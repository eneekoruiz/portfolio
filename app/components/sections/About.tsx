"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Tx } from "../../types";
import { useMotionEnabled } from "../../hooks/useMotionEnabled";
import { useSpringHover } from "../../hooks/useSpringHover";
import { SectionFrame } from "./SectionFrame";

import { MaskedCopy } from "../motion/MaskedCopy";

export function About({ t }: { t: Tx }) {
  const motion = useMotionEnabled();
  const linkRef = useSpringHover<HTMLAnchorElement>(motion);

  return (
    <SectionFrame id="about" index="02" label={t.abLb} title={t.abH}>
      <div className="about-composition relative z-10 grid">
        <div data-section-reveal className="relative">
          <p className="about-copy max-w-3xl text-pretty font-medium tracking-[-0.025em] text-ink relative z-10">
            <MaskedCopy text={t.mf} enabled={motion} />
          </p>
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
