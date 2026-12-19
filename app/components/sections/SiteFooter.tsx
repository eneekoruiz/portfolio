"use client";

import { GithubIcon, LinkedinIcon } from "lucide-react";
import { useMagnetic } from "../../hooks/useMagnetic";
import { useSound } from "../../hooks/useSound";
import { LiveStatus } from "../ui/LiveStatus";
import { PortalWarpBtn } from "../ui/Buttons";
import type { Tx } from "../../types";

export function SiteFooter({ t }: { t: Tx }) {
  const { playClick } = useSound();
  const magGithub = useMagnetic<HTMLAnchorElement>();
  const magLinkedin = useMagnetic<HTMLAnchorElement>();

  const handleClick = () => playClick();

  return (
    <footer
      className="border-t border-black/10 dark:border-white/10 py-6 md:py-8 px-5 md:px-8 max-w-[1200px] mx-auto flex flex-row items-center justify-between gap-3 md:gap-4"
      data-noprint
    >
      {/* Status and LAB share one line at every width. */}
      <div className="flex min-w-0 justify-start">
        <LiveStatus label={t.status} />
      </div>

      {/* Centro — Tech + Source (Oculto en móvil, visible en PC) */}
      <div className="hidden md:flex items-center gap-6">
        <a
          ref={magGithub}
          href="https://github.com/eneekoruiz"
          target="_blank"
          rel="noopener noreferrer"
          className="text-lead hover:text-brand transition-colors duration-300"
          onClick={handleClick}
          aria-label="GitHub"
        >
          <GithubIcon size={18} strokeWidth={2} />
        </a>
        <a
          ref={magLinkedin}
          href="https://linkedin.com/in/eneekoruiz"
          target="_blank"
          rel="noopener noreferrer"
          className="text-lead hover:text-brand transition-colors duration-300"
          onClick={handleClick}
          aria-label="LinkedIn"
        >
          <LinkedinIcon size={18} strokeWidth={2} />
        </a>
        <div className="w-[1px] h-4 bg-line mx-2" />
        <a
          href="https://github.com/eneekoruiz/portfolio"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.footerSrc}
          className="no-underline text-lead transition-colors duration-200 hover:text-brand"
          onClick={handleClick}
        >
          <p className="font-mono text-xs leading-none">
            {t.footerTech}
          </p>
        </a>
      </div>

      <div className="flex shrink-0 justify-end items-center">
        <PortalWarpBtn className="!h-10 !rounded-full !py-0 !px-4 !text-xs" />
      </div>
    </footer>
  );
}
