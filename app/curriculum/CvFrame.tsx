"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { CV } from "../data/links";
import { useLocale } from "../i18n/LocaleProvider";

/** After this long without a sign of life, offer the CV on its own page. */
const PATIENCE_MS = 20_000;

/** The CV, which is a site of its own, shown inside this one. */
export function CvFrame() {
  const { t } = useLocale();
  const frame = useRef<HTMLIFrameElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    const cv = frame.current?.contentWindow;
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== CV || event.source !== cv) return;
      if (event.data?.type === "set-cv-height") setState("ready");
      if (event.data?.type === "trigger-cv-print") {
        cv?.focus();
        cv?.print();
      }
    };
    window.addEventListener("message", onMessage);
    // It may have finished before this page was listening.
    cv?.postMessage({ type: "request-cv-ready" }, CV);
    const timer = setTimeout(() => setState((now) => (now === "loading" ? "failed" : now)), PATIENCE_MS);
    return () => {
      window.removeEventListener("message", onMessage);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="cv">
      <header className="cv-bar">
        <Link href="/" className="tool">
          <ArrowLeft size={18} aria-hidden="true" className="flip-rtl" />
          <span>{t.ui.back}</span>
        </Link>
        <a href={CV} target="_blank" rel="noopener noreferrer" className="tool">
          <span>{t.ui.newTab}</span>
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </header>
      <main id="main-content">
        <iframe
          ref={frame}
          src={CV}
          title={`Eneko Ruiz · ${t.cta.cv}`}
          data-ready={state === "ready" ? "" : undefined}
          allow="web-share; clipboard-write"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals allow-downloads"
          onLoad={() => setState("ready")}
        />
        {state === "failed" && (
          <div className="cv-failed" role="alert">
            <h1>{t.cv.unavailable}</h1>
            <p>{t.cv.fallback}</p>
          </div>
        )}
      </main>
    </div>
  );
}
