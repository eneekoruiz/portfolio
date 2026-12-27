"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { SECTIONS } from "../../data/sections";
import { CLIENTS, PROJECTS, REEL } from "../../data/showcase";
import { projectName } from "../../lib/project-name";
import { useScrollLock } from "../../hooks/useScrollLock";
import { useFocusTrap } from "../../hooks/useFocusTrap";
import { LANG_LABELS, LANGS } from "../../i18n/config";
import { useLocale } from "../../i18n/LocaleProvider";
import { setReturnPoint } from "../../lib/return-point";

interface Entry {
  id: string;
  label: string;
  /** What it answers to besides its name: a technology finds its projects. */
  words: string;
  run: () => void;
}

const plain = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLocaleLowerCase();

function goToSection(id: string) {
  const section = document.getElementById(id);
  if (!section) return;
  history.replaceState(history.state, "", `#${id}`);
  section.scrollIntoView();
  section.tabIndex = -1;
  section.focus({ preventScroll: true });
}

/** Search (⌘K): sections, projects by name or technology, and languages. */
export function SearchDialog({ onClose }: { onClose: () => void }) {
  const { t, setLang } = useLocale();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [at, setAt] = useState(0);
  const list = useId();
  const input = useRef<HTMLInputElement>(null);
  const options = useRef<HTMLDivElement>(null);
  const dialog = useFocusTrap(true);
  useScrollLock(true);
  useEffect(() => input.current?.focus({ preventScroll: true }), []);

  const groups = useMemo<{ label: string; entries: Entry[] }[]>(
    () => [
      {
        label: "",
        entries: SECTIONS.map((id) => ({ id, label: t.nav[id], words: "", run: () => goToSection(id) })),
      },
      {
        label: t.nav.work,
        entries: [...REEL, ...CLIENTS].map((id) => ({
          id,
          label: projectName(id, t),
          words: `${PROJECTS[id].stack.join(" ")} ${t.cases[id].line}`,
          run: () => {
            setReturnPoint({ id, scrollY });
            router.push(`/work/${id}`);
          },
        })),
      },
      {
        label: t.ui.language,
        entries: LANGS.map((code) => ({
          id: code,
          label: LANG_LABELS[code],
          words: code,
          run: () => setLang(code),
        })),
      },
    ],
    [t, router, setLang],
  );

  const wanted = plain(query.trim());
  const found = groups
    .map(({ label, entries }) => ({
      label,
      entries: wanted ? entries.filter((e) => plain(`${e.label} ${e.words}`).includes(wanted)) : entries,
    }))
    .filter(({ entries }) => entries.length > 0);
  const flat = found.flatMap(({ entries }) => entries);

  const choose = (entry: Entry | undefined) => {
    if (!entry) return;
    onClose();
    // Once the dialog has let go of the page and of the focus.
    requestAnimationFrame(() => requestAnimationFrame(entry.run));
  };

  const onKey = (event: KeyboardEvent) => {
    if (event.key === "Escape") onClose();
    else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!flat.length) return;
      const next = (at + (event.key === "ArrowDown" ? 1 : -1) + flat.length) % flat.length;
      setAt(next);
      options.current?.querySelectorAll('[role="option"]')[next]?.scrollIntoView({ block: "nearest" });
    } else if (event.key === "Enter" && event.target === input.current) {
      event.preventDefault();
      choose(flat[at]);
    }
  };

  return (
    <div className="search" role="dialog" aria-modal="true" aria-label={t.ui.search} onKeyDown={onKey}>
      <div className="veil" onClick={onClose} />
      <div ref={dialog} className="search-box">
        <div className="search-field">
          <Search size={20} aria-hidden="true" />
          <input
            ref={input}
            type="search"
            role="combobox"
            aria-expanded="true"
            aria-controls={list}
            aria-activedescendant={flat[at] ? `${list}-${flat[at].id}` : undefined}
            aria-label={t.ui.search}
            placeholder={t.ui.search}
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setAt(0);
            }}
          />
          <button type="button" className="tool" aria-label={t.ui.close} onClick={onClose}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <div ref={options} id={list} role="listbox" aria-label={t.ui.search} className="search-list">
          {found.map(({ label, entries }) => (
            <div key={label} role="group" aria-label={label || undefined}>
              {label && <p aria-hidden="true">{label}</p>}
              {entries.map((entry) => (
                <button
                  key={entry.id}
                  id={`${list}-${entry.id}`}
                  type="button"
                  role="option"
                  tabIndex={-1}
                  aria-selected={flat[at] === entry}
                  onClick={() => choose(entry)}
                  onPointerMove={() => setAt(flat.indexOf(entry))}
                >
                  {entry.label}
                </button>
              ))}
            </div>
          ))}
          {!flat.length && (
            <p role="status" className="search-none">
              {t.ui.noResults}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
