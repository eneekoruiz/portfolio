import React, { memo, useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight, Github, Plus, Star } from "lucide-react";
import { getTechColor } from "../../../lib/constants";
import { LIVE_URLS } from "../../../data/live-urls";
import type { Lang, RepoFull } from "../../../types";

/** Labels of the open card. */
const CARD_COPY: Record<Lang, { open: string; live: string; empty: string; updated: string }> = {
  es: { open: "Ver repositorio", live: "Ver despliegue", empty: "Sin descripción todavía.", updated: "Actualizado" },
  en: { open: "View repository", live: "View live site", empty: "No description yet.", updated: "Updated" },
  eu: { open: "Ikusi biltegia", live: "Ikusi webgunea", empty: "Deskribapenik ez oraindik.", updated: "Eguneratua" },
  fr: { open: "Voir le dépôt", live: "Voir le site", empty: "Pas encore de description.", updated: "Mis à jour" },
  it: { open: "Vedi repository", live: "Vedi il sito", empty: "Nessuna descrizione per ora.", updated: "Aggiornato" },
  de: { open: "Repository ansehen", live: "Live-Seite ansehen", empty: "Noch keine Beschreibung.", updated: "Aktualisiert" },
  pt: { open: "Ver repositório", live: "Ver site", empty: "Ainda sem descrição.", updated: "Atualizado" },
  ca: { open: "Veure el repositori", live: "Veure el web", empty: "Encara sense descripció.", updated: "Actualitzat" },
  gl: { open: "Ver repositorio", live: "Ver a web", empty: "Aínda sen descrición.", updated: "Actualizado" },
  ja: { open: "リポジトリを見る", live: "公開サイトを見る", empty: "説明はまだありません。", updated: "更新" },
  zh: { open: "查看仓库", live: "查看线上版本", empty: "暂无描述。", updated: "更新于" },
  ar: { open: "عرض المستودع", live: "عرض الموقع", empty: "لا يوجد وصف بعد.", updated: "آخر تحديث" },
  ru: { open: "Открыть репозиторий", live: "Открыть сайт", empty: "Описания пока нет.", updated: "Обновлено" },
  ko: { open: "저장소 보기", live: "사이트 보기", empty: "아직 설명이 없습니다.", updated: "업데이트" },
  hi: { open: "रिपॉज़िटरी देखें", live: "लाइव साइट देखें", empty: "अभी कोई विवरण नहीं।", updated: "अपडेट" },
  tr: { open: "Depoyu gör", live: "Siteyi gör", empty: "Henüz açıklama yok.", updated: "Güncellendi" },
  nl: { open: "Repository bekijken", live: "Live site bekijken", empty: "Nog geen beschrijving.", updated: "Bijgewerkt" },
  sv: { open: "Visa repository", live: "Visa sajten", empty: "Ingen beskrivning än.", updated: "Uppdaterad" },
  pl: { open: "Zobacz repozytorium", live: "Zobacz stronę", empty: "Brak opisu.", updated: "Zaktualizowano" },
  vi: { open: "Xem kho mã", live: "Xem trang web", empty: "Chưa có mô tả.", updated: "Cập nhật" },
};

/** One language chip: a dot in its colour and the name. */
function Chip({ name }: { name: string }) {
  return (
    <span className="repo-chip inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-ink/10 px-2.5 py-0.5 text-xs font-medium text-lead">
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: getTechColor(name) }} aria-hidden="true" />
      {name}
    </span>
  );
}

/**
 * Closed, the languages keep to one line: as many whole chips as fit, then
 * "+N" for the rest, right after the last chip (not at the far end of the
 * row). The chips are measured in an invisible copy, so three long names
 * never push "+N" onto a second line. Open, every language shows, wrapping.
 */
function LangChips({ languages, open }: { languages: string[]; open: boolean }) {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(languages.length);
  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const ruler = measureRef.current;
    if (!wrap || !ruler || open) return;
    const measure = () => {
      const available = wrap.clientWidth;
      const items = Array.from(ruler.children) as HTMLElement[];
      const more = items.pop();
      const gap = 6;
      const moreW = (more?.offsetWidth ?? 32) + gap;
      let used = 0;
      let fit = 0;
      for (let i = 0; i < items.length; i++) {
        const w = items[i].offsetWidth + (i > 0 ? gap : 0);
        const rest = items.length - (i + 1);
        if (used + w + (rest > 0 ? moreW : 0) > available) break;
        used += w;
        fit = i + 1;
      }
      setShown(Math.max(1, fit));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, [open, languages]);
  if (languages.length === 0) return null;
  const hidden = open ? 0 : Math.max(0, languages.length - shown);
  const visible = open ? languages : languages.slice(0, shown);
  return (
    <span ref={wrapRef} className="relative flex min-w-0 flex-1 items-center">
      <span className="repo-chips flex min-w-0 flex-wrap gap-1.5" data-open={open || undefined}>
        {visible.map((l) => (
          <Chip key={l} name={l} />
        ))}
        {hidden > 0 && (
          <span className="repo-card-more inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-ink/10 px-2.5 py-0.5 text-xs font-semibold text-lead">
            +{hidden}
          </span>
        )}
      </span>
      {/* The ruler: every chip and a "+N", laid out on one line, unseen. */}
      {!open && (
        <span ref={measureRef} className="pointer-events-none invisible absolute left-0 top-0 flex gap-1.5 whitespace-nowrap" aria-hidden="true">
          {languages.map((l) => (
            <Chip key={l} name={l} />
          ))}
          <span className="repo-card-more inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-ink/10 px-2.5 py-0.5 text-xs font-semibold text-lead">
            +{languages.length}
          </span>
        </span>
      )}
    </span>
  );
}

/** Black or white, whichever reads better on a language colour. */
function readableOn(hex: string) {
  const m = /^#?([\da-f]{6})$/i.exec(hex.trim());
  if (!m) return "#ffffff";
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(m[1].slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum > 0.36 ? "#111317" : "#ffffff";
}

interface RepoRowProps {
  r: RepoFull;
  idx: number;
  activeRepo: number | null;
  setActiveRepo: (i: number | null) => void;
  lineRef: (el: HTMLDivElement | null) => void;
  isMobile?: boolean;
  menu?: boolean;
  lang?: Lang;
  actionLabel?: string;
}

/**
 * One repository. Closed, it is a single line: name, up to four languages
 * and when it was last touched. A click or Enter opens it into a card with
 * the description, every language, and the actions: the repository, and the
 * published site when there is one. One card is open at a time.
 */
function RepoRowComponent({
  r,
  idx,
  activeRepo,
  setActiveRepo,
  lineRef,
  menu,
  lang = "es",
}: RepoRowProps) {
  const open = activeRepo === idx && !menu;
  const copy = CARD_COPY[lang] ?? CARD_COPY.en;
  const languages = (r.langs ?? []).reduce<string[]>((list, value) => {
    const language = value.trim();
    if (language && !list.some((l) => l.toLowerCase() === language.toLowerCase()))
      list.push(language);
    return list;
  }, []);
  const accent = getTechColor(languages[0]);
  const accentInk = readableOn(accent);
  const live = r.homepage || LIVE_URLS[r.name.toLowerCase()] || null;
  const pushed = new Date(r.pushed_at);
  const updated = Number.isNaN(pushed.getTime())
    ? r.pushed_at.split("-")[0]
    : new Intl.DateTimeFormat(lang, { month: "short", year: "numeric" }).format(pushed);
  const panelId = `repo-panel-${r.id}`;

  return (
    <div
      ref={lineRef}
      data-repo-row
      data-open={open || undefined}
      className="repo-card border-b border-black/[0.06] dark:border-white/[0.08]"
      style={{ "--repo-accent": accent } as React.CSSProperties}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setActiveRepo(open ? null : idx)}
        className="repo-card-head group flex w-full items-center gap-4 py-4 md:py-5 text-left"
      >
        <span className="flex min-w-0 flex-1 flex-col gap-2 md:flex-row md:items-center md:gap-4">
          <span className="repo-card-name truncate text-base font-semibold tracking-[-0.01em] text-ink md:text-lg">
            {r.name}
          </span>
          <LangChips languages={languages} open={open} />
        </span>
        <span className="hidden shrink-0 text-sm text-lead md:inline">{updated}</span>
        <span className="repo-card-toggle flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/10 text-lead">
          <Plus size={15} aria-hidden="true" />
        </span>
      </button>

      <div id={panelId} className="repo-card-panel" aria-hidden={!open} inert={!open}>
        <div className="overflow-hidden">
          <div className="repo-card-body pb-5 pr-2 md:pb-6">
            <p className={`max-w-2xl text-base leading-relaxed ${r.description ? "text-ink/85" : "italic text-lead"}`}>
              {r.description || copy.empty}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {/* In the colour of the repository's main language. */}
              <a
                href={r.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="repo-card-action materia-button !min-h-10 !py-2 !px-5 text-sm font-semibold"
                style={{ background: accent, color: accentInk }}
              >
                <Github size={15} aria-hidden="true" /> {copy.open}
                {r.stargazers_count > 0 && (
                  <span className="repo-card-stars inline-flex items-center gap-1 whitespace-nowrap opacity-80">
                    <Star size={13} aria-hidden="true" /> {r.stargazers_count}
                  </span>
                )}
              </a>
              {live && (
                <a
                  href={live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="repo-card-action repo-card-live materia-button border !min-h-10 !py-2 !px-5 text-sm font-semibold text-ink"
                >
                  {copy.live} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export const RepoRow = memo(RepoRowComponent, (prev, next) => {
  const prevOpen = prev.activeRepo === prev.idx;
  const nextOpen = next.activeRepo === next.idx;
  return (
    prevOpen === nextOpen &&
    prev.r === next.r &&
    prev.menu === next.menu &&
    prev.lang === next.lang
  );
});
