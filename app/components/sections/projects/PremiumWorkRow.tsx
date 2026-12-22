"use client";

import { useRef, useState, type CSSProperties } from "react";
import { useRouter } from "next/navigation";
import { UI_COPY } from "../../../data/interface-translations";
import { PROJECTS_CONTENT } from "../../../data/projects";
import { ArrowUpRight, ArrowRight, Plus, Github } from "lucide-react";
import { getTechColor } from "../../../lib/constants";
import type { ProjectCard, Lang } from "../../../types";
import { PROJ_THEMES, DEFAULT_THEME } from "../../../data/config";
import { saveNavState } from "../../../lib/navigationPersistence";
import { useMateriaSurface } from "../../../hooks/useMateriaSurface";
import { useSpringAccordion } from "../../../hooks/useSpringAccordion";
import { useSpringHover } from "../../../hooks/useSpringHover";
import { usePreferredMotion } from "../../../hooks/usePreferredMotion";
import { useProjectTension } from "../../../hooks/useProjectTension";
import { useSandRipple } from "../../../hooks/useSandRipple";
import { useUmbral } from "../../motion/UmbralProvider";
import { ProjectVisual } from "../../motion/ProjectVisual";
import { triggerTectonicImpact } from "../../../lib/tectonic";
import { LIVE_URLS } from "../../../data/live-urls";

/** "Has a live demo", not "in use": the salon booking system, for one, is
 *  delivered but not live for its client yet. */
const LIVE_LABEL: Record<Lang, string> = {
  es: "Demo en línea",
  en: "Live demo",
  eu: "Demoa sarean",
  fr: "Démo en ligne",
  it: "Demo online",
  de: "Live-Demo",
  pt: "Demo online",
  ca: "Demo en línia",
  gl: "Demo en liña",
  ja: "デモ公開中",
  zh: "在线演示",
  ar: "عرض تجريبي مباشر",
  ru: "Демо онлайн",
  ko: "라이브 데모",
  hi: "लाइव डेमो",
  tr: "Canlı demo",
  nl: "Live demo",
  sv: "Livedemo",
  pl: "Demo online",
  vi: "Bản demo trực tuyến",
};

interface WorkRowProps {
  proj: ProjectCard;
  idx: number;
  isExpanded: boolean;
  onToggle: () => void;
  onHoverProject: (project: { name: string; color: string } | null) => void;
  menu?: boolean;
  skipAnimation?: boolean;
  motionEnabled: boolean;
  lang: Lang;
}

export function PremiumWorkRow({
  proj,
  idx,
  isExpanded,
  onToggle,
  onHoverProject,
  menu,
  skipAnimation,
  motionEnabled,
  lang,
}: WorkRowProps) {
  const router = useRouter();
  const navigate = useUmbral();
  const reduced = usePreferredMotion();
  const enabled = motionEnabled && !reduced && !menu;
  const rowRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const prefetched = useRef(false);
  const [lensStep, setLensStep] = useState(0);
  const safeId = proj.name.toLowerCase().replace(/[\s_]+/g, "-");
  const panelId = `panel-${safeId}`;
  const theme = PROJ_THEMES[safeId] ?? DEFAULT_THEME;
  const copy = UI_COPY[lang];
  // Same fallback as the case study: the visitor's language, then English.
  const content =
    PROJECTS_CONTENT[safeId]?.[lang] ?? PROJECTS_CONTENT[safeId]?.en;
  const lens = [
    {
      label: copy.stages[0],
      title: content?.title ?? proj.name,
      body: content?.objective ?? proj.desc,
    },
    {
      label: copy.stages[1],
      title: content?.algorithmH ?? copy.stages[1],
      body: content?.algorithmP ?? proj.desc,
    },
    {
      label: copy.stages[2],
      title: content?.outcomeH ?? copy.stages[2],
      body: content?.outcomeP ?? proj.desc,
    },
  ];
  const actionRef = useSpringHover<HTMLAnchorElement>(enabled);
  useMateriaSurface(rowRef, theme.color, enabled);
  useProjectTension(rowRef, enabled, isExpanded, idx);
  useSandRipple(rowRef, enabled);
  useSpringAccordion(bodyRef, contentRef, isExpanded, enabled, skipAnimation);
  const prefetch = () => {
    // Hover/focus signals navigation intent even when decorative motion is off.
    if (theme.hasAudit && !menu && !prefetched.current) {
      prefetched.current = true;
      router.prefetch(`/work/${safeId}`);
    }
  };
  const handleNavigate = (event: React.MouseEvent<HTMLElement>) => {
    triggerTectonicImpact(event.clientX, event.clientY, 1.2);
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      !rowRef.current
    )
      return;
    event.preventDefault();
    saveNavState({ openIdx: isExpanded ? idx : null, scrollY: window.scrollY });
    onHoverProject(null);
    navigate({
      source: rowRef.current,
      id: safeId,
      color: theme.color,
      url: `/work/${safeId}`,
    });
  };
  return (
    <div
      ref={rowRef}
      data-materia-surface={safeId}
      data-expanded={isExpanded}
      data-preview-motion={enabled}
      className="materia-surface work-surface group/work relative text-ink"
      style={{ "--surface-color": theme.color } as CSSProperties}
      onPointerEnter={() => {
        prefetch();
        onHoverProject({ name: proj.name, color: theme.color });
      }}
      onPointerLeave={(event) => {
        if (!event.currentTarget.contains(document.activeElement))
          onHoverProject(null);
      }}
      onFocus={() => {
        prefetch();
        onHoverProject({ name: proj.name, color: theme.color });
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          onHoverProject(null);
      }}
    >
      <span className="work-sand" aria-hidden="true">
        <span className="work-sand-ripple" />
      </span>
      <div className="work-surface-header relative z-10 flex flex-col gap-4 p-5 md:p-6 lg:p-7">
        {/* Top Metadata & Tech Badges */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-medium text-lead">
            <span className="font-semibold" style={{ color: theme.color }}>
              {proj.tag}
            </span>
            <span className="mx-2 text-lead/40" aria-hidden="true">·</span>
            {proj.year}
            {LIVE_URLS[safeId] && (
              <span className="work-live">
                <span className="work-live-dot" aria-hidden="true" />
                {LIVE_LABEL[lang] ?? LIVE_LABEL.en}
              </span>
            )}
          </p>

          <div
            className="work-tech flex flex-wrap items-center gap-2"
            aria-label={copy.technologies}
          >
            {proj.langs.slice(0, 3).map((language) => (
              <span
                key={language}
                className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 px-2.5 py-0.5 text-xs font-medium whitespace-nowrap text-lead transition-colors hover:text-ink hover:border-ink/30"
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ background: getTechColor(language) }}
                  aria-hidden="true"
                />
                {language}
              </span>
            ))}
            {proj.langs.length > 3 && (
              <span className="text-xs font-medium text-lead">
                +{proj.langs.length - 3}
              </span>
            )}
          </div>
        </div>

        {/* Content Body: Title + Description on left, Studio Preview on right */}
        <div className="work-story grid gap-5 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-center">
          <div className="work-copy min-w-0 flex flex-col justify-center">
            <h3
              data-project-title
              className="work-project-title text-balance break-words text-[clamp(2.4rem,4.4vw,4.2rem)] font-black capitalize leading-[0.98] tracking-[-0.05em] text-ink transition-all duration-300"
            >
              {content?.title ?? proj.name.replace(/[-_]/g, " ")}
            </h3>
            {/* One line of what it is: the case study tells the rest. */}
            <p className="work-project-desc mt-2 max-w-xl text-sm leading-relaxed text-lead line-clamp-2 transition-all duration-300">
              {content?.subtitle ?? proj.desc}
            </p>
          </div>

          <a
            href={
              theme.hasAudit
                ? `/work/${safeId}`
                : `https://github.com/eneekoruiz/${proj.name}`
            }
            onClick={(e) => {
              if (theme.hasAudit) {
                handleNavigate(e);
              } else {
                triggerTectonicImpact(e.clientX, e.clientY, 1.0);
              }
            }}
            onFocus={prefetch}
            onPointerEnter={prefetch}
            target={theme.hasAudit ? undefined : "_blank"}
            rel={theme.hasAudit ? undefined : "noopener noreferrer"}
            aria-label={`${copy.preview}: ${content?.title ?? proj.name}`}
            className="work-preview min-w-0 rounded-xl text-left"
          >
            <div className="work-preview-object" aria-hidden="true">
              <ProjectVisual id={safeId} presentation="studio" />
            </div>
            <span className="work-preview-caption" aria-hidden="true">
              <span>{copy.preview}</span>
              <span className="work-preview-open">
                {theme.hasAudit ? copy.explore : copy.source}
                <ArrowUpRight size={13} aria-hidden="true" />
              </span>
            </span>
          </a>
        </div>

        {/* Action Command Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-3">
            <a
              ref={actionRef}
              href={
                theme.hasAudit
                  ? `/work/${safeId}`
                  : `https://github.com/eneekoruiz/${proj.name}`
              }
              onClick={(e) => {
                if (theme.hasAudit) {
                  handleNavigate(e);
                } else {
                  triggerTectonicImpact(e.clientX, e.clientY, 1.0);
                }
              }}
              onFocus={prefetch}
              onPointerEnter={prefetch}
              target={theme.hasAudit ? undefined : "_blank"}
              rel={theme.hasAudit ? undefined : "noopener noreferrer"}
              className="materia-button work-project-action bg-ink text-page !min-h-10 !py-2 !px-5"
            >
              {theme.hasAudit ? copy.explore : copy.source}
              {theme.hasAudit ? (
                <ArrowRight size={15} aria-hidden="true" />
              ) : (
                <ArrowUpRight size={15} aria-hidden="true" />
              )}
            </a>
            <button
              id={`btn-${safeId}`}
              type="button"
              onClick={(e) => {
                triggerTectonicImpact(e.clientX, e.clientY, 0.9);
                onToggle();
              }}
              aria-expanded={isExpanded}
              aria-controls={panelId}
              className="materia-button border border-ink/15 text-ink hover:border-ink/30 !min-h-10 !py-2 !px-4 text-sm font-medium"
            >
              {copy.details}
              <Plus
                className="work-expand-icon transition-transform duration-300"
                size={14}
                strokeWidth={2}
                aria-hidden="true"
              />
            </button>
            {theme.hasAudit && (
              <a
                href={`https://github.com/eneekoruiz/${proj.name}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => triggerTectonicImpact(e.clientX, e.clientY, 0.9)}
                aria-label={`${copy.source} · GitHub`}
                className="work-source-button materia-button border border-ink/15 text-ink hover:border-ink/30 !min-h-10 !py-2 !px-4 text-sm font-medium"
              >
                <Github size={15} aria-hidden="true" />
                <span className="work-source-label">{copy.source}</span>
              </a>
            )}
          </div>
        </div>
      </div>
      <div
        ref={bodyRef}
        id={panelId}
        data-project-body
        role="region"
        aria-labelledby={`btn-${safeId}`}
        aria-hidden={!isExpanded}
        inert={!isExpanded}
        className="relative z-10 overflow-hidden"
        style={{ height: isExpanded ? "auto" : 0, opacity: isExpanded ? 1 : 0 }}
      >
        <div ref={contentRef} className="px-5 pb-5 md:px-7 md:pb-7">
          <div
            data-work-panel
            data-decision-lens
            className="border-t border-ink/10 pt-3"
          >
            <div
              role="tablist"
              aria-label={copy.lifecycle}
              className="relative flex flex-wrap gap-x-5 border-b border-ink/10"
            >
              {lens.map((item, i) => (
                <button
                  key={item.label}
                  id={`${panelId}-lens-tab-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={lensStep === i}
                  aria-controls={`${panelId}-lens-panel`}
                  tabIndex={lensStep === i ? 0 : -1}
                  onClick={() => setLensStep(i)}
                  onKeyDown={(event) => {
                    const next =
                      event.key === "ArrowRight"
                        ? (i + 1) % lens.length
                        : event.key === "ArrowLeft"
                          ? (i - 1 + lens.length) % lens.length
                          : event.key === "Home"
                            ? 0
                            : event.key === "End"
                              ? lens.length - 1
                              : null;
                    if (next === null) return;
                    event.preventDefault();
                    setLensStep(next);
                    requestAnimationFrame(() =>
                      document
                        .getElementById(`${panelId}-lens-tab-${next}`)
                        ?.focus(),
                    );
                  }}
                  className="min-h-11 border-b-2 px-1 text-sm font-medium text-lead hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
                  style={{
                    borderColor: lensStep === i ? theme.color : "transparent",
                    color: lensStep === i ? "var(--ink)" : undefined,
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div
              key={`${safeId}-${lang}-${lensStep}`}
              id={`${panelId}-lens-panel`}
              role="tabpanel"
              aria-labelledby={`${panelId}-lens-tab-${lensStep}`}
              data-lens-panel
              className="work-lens-panel pt-4"
            >
              <h4 className="mb-2 text-balance text-base font-semibold tracking-[-0.02em]">
                {lens[lensStep].title}
              </h4>
              <p className="max-w-3xl text-sm leading-relaxed text-lead">
                {lens[lensStep].body}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
