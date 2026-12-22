"use client";

import { getImageProps } from "next/image";
import type { CSSProperties } from "react";
import { PROJ_THEMES } from "../../data/config";
import { PROJECT_MEDIA, type ProjectMedia } from "../../data/project-media";
import { CODE_SNIPPETS } from "../../data/projects";
import { useTranslations } from "../../hooks/useTranslations";
import { readableAccent, SURFACES } from "../../lib/contrast";
import "../../styles/project-visuals.css";

const PLATES: Record<
  string,
  { number: string; title: string; mark: string; file: string }
> = {
  salon: {
    number: "01",
    title: "AGL Beauty Salon",
    mark: "SB",
    file: "scheduler/index.ts",
  },
  recordatorios: {
    number: "02",
    title: "Recordatorios Élite",
    mark: "TSK",
    file: "sync/syncManager.ts",
  },
  passwordmanager: {
    number: "03",
    title: "Contras",
    mark: "SEC",
    file: "cryptoVault.ts",
  },
  regla: {
    number: "04",
    title: "Ayudándonos",
    mark: "BIO",
    file: "services/predictiveEngine.ts",
  },
  "who-are-ya-backend": {
    number: "05",
    title: "Who Are Ya?",
    mark: "API",
    file: "players.controller.js",
  },
  rides24ofiziala: {
    number: "06",
    title: "Rides24",
    mark: "24",
    file: "DataAccess.java",
  },
  nutricion: {
    number: "07",
    title: "Alba Rogado",
    mark: "NU",
    file: "api/webhooks/stripe/route.ts",
  },
  deportista: {
    number: "08",
    title: "Mugituzfit",
    mark: "FIT",
    file: "admin/EditableField.tsx",
  },
  eventos: {
    number: "09",
    title: "RAK$ CLUB",
    mark: "3D",
    file: "AirplaneExperience.tsx",
  },
  disenadora: {
    number: "10",
    title: "Nayla Aguado",
    mark: "DG",
    file: "components/TiltCard.tsx",
  },
  tabs: {
    number: "11",
    title: "Tabs & Chords",
    mark: "TAB",
    file: "audio/PitchDetector.js",
  },
};

/** These are source-grounded visual studies, never screenshots of invented interfaces. */
function ProjectStudy({ id }: { id: string }) {
  return (
    <svg
      className="project-study-diagram"
      viewBox="0 0 360 200"
      fill="none"
      aria-hidden="true"
    >
      {id === "recordatorios" ? (
        <>
          <path className="study-rule" d="M60 50h80v100h-80zM190 50h110v100H190z" />
          <path className="study-route" d="M140 100h50" />
          <circle className="study-dot" cx="165" cy="100" r="4" />
          <rect className="study-node study-node-primary" x="75" y="70" width="50" height="24" rx="3" />
          <text x="100" y="86" className="study-text-primary">LWW</text>
          <text x="100" y="130">IndexedDB</text>
          <text x="245" y="86">Postgres</text>
          <text x="245" y="130">MCP Agent</text>
        </>
      ) : id === "passwordmanager" ? (
        <>
          <circle className="study-stop" cx="180" cy="100" r="48" />
          <path className="study-lock" d="M172 90v-8a8 8 0 0 1 16 0v8m-18 0h20v18h-20z" />
          <path className="study-rule" d="M50 100h82M228 100h82" />
          <text x="90" y="90">PBKDF2</text>
          <text x="270" y="90">AES-GCM</text>
          <text x="180" y="165" className="study-text-primary">WebAuthn</text>
        </>
      ) : id === "regla" ? (
        <>
          <path className="study-rule study-route" d="M50 130c40-70 80-70 120 0s80 70 120 0" />
          <circle className="study-stop" cx="110" cy="95" r="8" />
          <circle className="study-stop" cx="230" cy="130" r="8" />
          <path className="study-rule" d="M50 160h260" />
          <text x="110" y="75">Ovulation</text>
          <text x="230" y="155">Cycle Start</text>
          <text x="180" y="185">Capacitor iOS / Android</text>
        </>
      ) : id === "who-are-ya-backend" ? (
        <>
          <path
            className="study-rule"
            d="M72 48h58v52h54M72 152h58v-52M248 100h62"
          />
          <rect
            className="study-node"
            x="48"
            y="31"
            width="60"
            height="34"
            rx="3"
          />
          <rect
            className="study-node"
            x="48"
            y="135"
            width="60"
            height="34"
            rx="3"
          />
          <rect
            className="study-node study-node-primary"
            x="164"
            y="63"
            width="84"
            height="74"
            rx="4"
          />
          <path
            className="study-database"
            d="M298 78c0-7 42-7 42 0v43c0 7-42 7-42 0V78Zm0 0c0 7 42 7 42 0m-42 20c0 7 42 7 42 0"
          />
          <text x="78" y="52">
            query
          </text>
          <text x="78" y="156">
            filter
          </text>
          <text x="206" y="104" className="study-text-primary">
            controller
          </text>
          <text x="319" y="146">
            MongoDB
          </text>
          <circle className="study-dot" cx="130" cy="100" r="4" />
          <circle className="study-dot" cx="280" cy="100" r="4" />
        </>
      ) : id === "rides24ofiziala" ? (
        <>
          <path
            className="study-rule study-route"
            d="M46 148h50c28 0 20-91 56-91h88c26 0 13 91 45 91h34"
          />
          <path className="study-rule" d="M96 25v149M238 25v149" />
          <circle className="study-stop" cx="96" cy="147" r="11" />
          <circle className="study-stop" cx="239" cy="57" r="11" />
          <circle className="study-dot" cx="319" cy="148" r="5" />
          <rect
            className="study-node"
            x="141"
            y="93"
            width="81"
            height="47"
            rx="3"
          />
          <path
            className="study-lock"
            d="M175 112v-5a6 6 0 0 1 12 0v5m-15 0h18v13h-18z"
          />
          <text x="177" y="173">
            tx.commit()
          </text>
        </>
      ) : id === "spotshare-parking" ? (
        <>
          <path
            className="study-rule"
            d="M95 24v152M145 24v152M195 24v152M245 24v152M95 75h200M95 125h200"
          />
          <path className="study-parking" d="M95 25h200v150H95" />
          <rect
            className="study-node-primary"
            x="149"
            y="79"
            width="42"
            height="42"
            rx="2"
          />
          <text
            className="study-text-primary study-parking-mark"
            x="170"
            y="107"
          >
            P
          </text>
          <path className="study-route" d="M34 100h49M265 100h48" />
          <circle className="study-dot" cx="34" cy="100" r="4" />
          <path className="study-rule" d="m307 94 6 6-6 6" />
          <text x="195" y="194">
            reserveSpot()
          </text>
        </>
      ) : (
        <>
          <path
            className="study-rule"
            d="M65 28h250M65 171h250M97 15v170M284 15v170"
          />
          <path
            className="study-focus"
            d="M146 46h-17v17m0 73v17h17m106 0h17v-17m0-73V46h-17"
          />
          <text className="study-glyph" x="199" y="122">
            Aa
          </text>
          <path className="study-route" d="M140 184h83" />
          <text x="258" y="188">
            Tab
          </text>
        </>
      )}
    </svg>
  );
}

/**
 * A capture with art direction: the phone-width screen on phones, the desktop
 * one from 768px up (next/image getImageProps, as its docs recommend).
 */
function CaptureImage({
  media,
  alt,
  sizes,
  priority,
  phone,
}: {
  media: ProjectMedia;
  alt: string;
  sizes: string;
  priority: boolean;
  /** Offer the portrait phone capture on small screens (tall frames only). */
  phone: boolean;
}) {
  const common = { alt, sizes, preload: priority };
  const {
    props: { srcSet: desktop, ...rest },
  } = getImageProps({ ...common, src: media.src, width: 1440, height: 900, quality: 75 });
  // The reel's cards have a wide, short frame even on a phone: a portrait
  // capture there showed only its top strip (often an empty header). Only
  // tall frames (the case study page) take the phone capture; the cards use
  // presentation="studio".
  const mobile = phone && media.mobile
    ? getImageProps({ ...common, src: media.mobile, width: 585, height: 1266, quality: 75 }).props.srcSet
    : null;
  return (
    <picture>
      {mobile && <source media="(max-width: 767px)" srcSet={mobile} sizes={sizes} />}
      {/* The <img> always carries the desktop srcSet and sizes: without
          them a phone fell back to src, the 3840 px file. */}
      <img
        {...rest}
        srcSet={desktop}
        sizes={sizes}
        alt={alt}
        className="absolute inset-0 h-full w-full object-cover object-top"
      />
    </picture>
  );
}

/** Shared source-grounded plate; the work list adds a local studio treatment. */
export function ProjectVisual({
  id,
  className = "",
  priority = false,
  presentation = "plate",
}: {
  id: string;
  className?: string;
  priority?: boolean;
  presentation?: "plate" | "studio";
}) {
  const { ui } = useTranslations();
  const media = PROJECT_MEDIA[id];
  const code = CODE_SNIPPETS[id];
  const plate = PLATES[id];
  const unavailable = !media && !code;
  const title = media?.title ?? plate?.title ?? ui.preview;
  const accent = PROJ_THEMES[id]?.color ?? "var(--brand)";
  return (
    <div
      data-project-visual={id}
      data-preview-presentation={presentation}
      data-preview-kind={
        media ? "capture" : unavailable ? "unavailable" : "code"
      }
      className={`project-visual project-plate ${className}`}
      style={
        {
          "--plate-accent": accent,
          // The 9px index reads on either theme's page (4.5:1); the plate's
          // larger marks keep the pure project colour.
          "--plate-accent-text": readableAccent(accent, SURFACES.light.page, SURFACES.light.ink),
          "--plate-accent-text-dark": readableAccent(accent, SURFACES.dark.page, SURFACES.dark.ink),
        } as CSSProperties
      }
    >
      <div className="project-visual-frame project-plate-frame">
        <div
          className="project-visual-chrome project-plate-chrome"
          aria-hidden="true"
        >
          <span className="project-plate-index">{plate?.number ?? "—"}</span>
          <span className="project-plate-name">{title}</span>
          <span className="project-plate-arrow">↗</span>
        </div>
        <div className="project-visual-content project-plate-content">
          {media ? (
            <div className="project-capture project-parallax-wrapper">
              <CaptureImage
                media={media}
                alt={`${ui.preview}: ${media.title}`}
                priority={priority}
                phone={presentation !== "studio"}
                sizes={
                  presentation === "studio"
                    ? "(max-width: 767px) 80vw, (max-width: 1023px) 35vw, 520px"
                    : "(max-width: 768px) 90vw, 520px"
                }
              />
            </div>
          ) : code && !unavailable ? (
            <pre dir="ltr" className="preview-source" data-project-source={id}>
              <code>{code.split("\n").slice(0, 11).join("\n")}</code>
            </pre>
          ) : plate ? (
            <div
              className={`project-study project-study-${id}`}
              role="img"
              aria-label={`${ui.preview}: ${title}`}
            >
              <span className="project-study-label">{ui.preview}</span>
              <span className="project-study-mark" aria-hidden="true">
                {plate.mark}
              </span>
              <ProjectStudy id={id} />
              {plate.file && (
                <span className="project-study-caption" dir="ltr">
                  {plate.file}
                </span>
              )}
              {unavailable && (
                <span className="project-study-disclaimer">
                  {ui.previewUnavailable}
                </span>
              )}
            </div>
          ) : (
            <div className="project-study project-study-unknown">
              <span className="project-study-mark" aria-hidden="true">
                ↗
              </span>
              <span className="project-study-disclaimer">
                {ui.previewUnavailable}
              </span>
            </div>
          )}
        </div>
      </div>
      <span className="project-visual-glint" aria-hidden="true" />
    </div>
  );
}
