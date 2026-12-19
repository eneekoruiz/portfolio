import React, { memo, useState } from "react";
import { ArrowUpRight, Check, Copy, Plus, Star } from "lucide-react";
import { getTechColor } from "../../../lib/constants";
import type { Lang, RepoFull } from "../../../types";

/** Labels of the open card; README and commits read the same everywhere. */
const CARD_COPY: Record<
  Lang,
  { open: string; clone: string; copied: string; empty: string; updated: string }
> = {
  es: { open: "Ver repositorio", clone: "Copiar git clone", copied: "Copiado", empty: "Sin descripción todavía.", updated: "Actualizado" },
  en: { open: "View repository", clone: "Copy git clone", copied: "Copied", empty: "No description yet.", updated: "Updated" },
  eu: { open: "Ikusi biltegia", clone: "Kopiatu git clone", copied: "Kopiatuta", empty: "Deskribapenik ez oraindik.", updated: "Eguneratua" },
  fr: { open: "Voir le dépôt", clone: "Copier git clone", copied: "Copié", empty: "Pas encore de description.", updated: "Mis à jour" },
  it: { open: "Vedi repository", clone: "Copia git clone", copied: "Copiato", empty: "Nessuna descrizione per ora.", updated: "Aggiornato" },
  de: { open: "Repository ansehen", clone: "git clone kopieren", copied: "Kopiert", empty: "Noch keine Beschreibung.", updated: "Aktualisiert" },
  pt: { open: "Ver repositório", clone: "Copiar git clone", copied: "Copiado", empty: "Ainda sem descrição.", updated: "Atualizado" },
  ca: { open: "Veure el repositori", clone: "Copia git clone", copied: "Copiat", empty: "Encara sense descripció.", updated: "Actualitzat" },
  gl: { open: "Ver repositorio", clone: "Copiar git clone", copied: "Copiado", empty: "Aínda sen descrición.", updated: "Actualizado" },
  ja: { open: "リポジトリを見る", clone: "git clone をコピー", copied: "コピーしました", empty: "説明はまだありません。", updated: "更新" },
  zh: { open: "查看仓库", clone: "复制 git clone", copied: "已复制", empty: "暂无描述。", updated: "更新于" },
  ar: { open: "عرض المستودع", clone: "نسخ git clone", copied: "تم النسخ", empty: "لا يوجد وصف بعد.", updated: "آخر تحديث" },
  ru: { open: "Открыть репозиторий", clone: "Копировать git clone", copied: "Скопировано", empty: "Описания пока нет.", updated: "Обновлено" },
  ko: { open: "저장소 보기", clone: "git clone 복사", copied: "복사됨", empty: "아직 설명이 없습니다.", updated: "업데이트" },
  hi: { open: "रिपॉज़िटरी देखें", clone: "git clone कॉपी करें", copied: "कॉपी हो गया", empty: "अभी कोई विवरण नहीं।", updated: "अपडेट" },
  tr: { open: "Depoyu gör", clone: "git clone kopyala", copied: "Kopyalandı", empty: "Henüz açıklama yok.", updated: "Güncellendi" },
  nl: { open: "Repository bekijken", clone: "git clone kopiëren", copied: "Gekopieerd", empty: "Nog geen beschrijving.", updated: "Bijgewerkt" },
  sv: { open: "Visa repository", clone: "Kopiera git clone", copied: "Kopierat", empty: "Ingen beskrivning än.", updated: "Uppdaterad" },
  pl: { open: "Zobacz repozytorium", clone: "Kopiuj git clone", copied: "Skopiowano", empty: "Brak opisu.", updated: "Zaktualizowano" },
  vi: { open: "Xem kho mã", clone: "Sao chép git clone", copied: "Đã sao chép", empty: "Chưa có mô tả.", updated: "Cập nhật" },
};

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
 * the description and two actions, open the repository or copy the clone
 * command. One card is open at a time.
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
  const [copied, setCopied] = useState(false);
  const languages = (r.langs ?? []).reduce<string[]>((list, value) => {
    const language = value.trim();
    if (language && !list.some((l) => l.toLowerCase() === language.toLowerCase()))
      list.push(language);
    return list;
  }, []);
  const accent = getTechColor(languages[0]);
  const pushed = new Date(r.pushed_at);
  const updated = Number.isNaN(pushed.getTime())
    ? r.pushed_at.split("-")[0]
    : new Intl.DateTimeFormat(lang, { month: "short", year: "numeric" }).format(pushed);
  const panelId = `repo-panel-${r.id}`;

  const copyClone = async () => {
    try {
      await navigator.clipboard.writeText(`git clone ${r.html_url}.git`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* The command stays visible in the card to select by hand. */
    }
  };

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
          <span className="flex flex-wrap gap-1.5">
            {languages.slice(0, 4).map((l) => (
              <span
                key={l}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-ink/10 px-2.5 py-0.5 text-xs font-medium text-lead"
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ background: getTechColor(l) }}
                  aria-hidden="true"
                />
                {l}
              </span>
            ))}
          </span>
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
              <a
                href={r.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="materia-button bg-ink text-page !min-h-10 !py-2 !px-5 text-sm font-semibold"
              >
                {copy.open} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={copyClone}
                className="materia-button border border-ink/15 text-ink hover:border-ink/30 !min-h-10 !py-2 !px-4 text-sm font-medium"
              >
                {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                <span aria-live="polite">{copied ? copy.copied : copy.clone}</span>
              </button>
              {r.stargazers_count > 0 && (
                <span className="ml-1 inline-flex items-center gap-1 text-sm text-lead">
                  <Star size={14} aria-hidden="true" /> {r.stargazers_count}
                </span>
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
