"use client";

import { memo, useId, useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight, Plus, Star } from "lucide-react";
import { isProjectId, PROJECTS } from "../../data/showcase";
import { useLocale } from "../../i18n/LocaleProvider";
import { techColor } from "../../lib/tech-colors";
import type { Repo } from "../../types";
import { DemoLink } from "../showcase/Demo";

const GAP = 6;
/** Room for "+12". */
const MORE = 46;

/**
 * Closed, the technologies keep to one line: as many whole names as fit, then
 * "+N" right after the last one. Open, all of them.
 */
function Chips({ names, all }: { names: readonly string[]; all: boolean }) {
  const row = useRef<HTMLSpanElement>(null);
  const [fit, setFit] = useState(names.length);

  useLayoutEffect(() => {
    const el = row.current;
    if (!el || all) return;
    const measure = () => {
      const widths = Array.from(el.querySelectorAll<HTMLElement>("[data-chip]"), (chip) => chip.offsetWidth + GAP);
      let used = 0;
      let count = 0;
      while (count < widths.length) {
        used += widths[count];
        if (used + (count + 1 < widths.length ? MORE : 0) > el.clientWidth + GAP) break;
        count++;
      }
      setFit(Math.max(1, count));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    measure();
    return () => observer.disconnect();
  }, [names, all]);

  const out = all ? 0 : names.length - fit;
  return (
    <span ref={row} className="chips" data-all={all ? "" : undefined}>
      {names.map((name, i) => (
        // The ones that don't fit stay in the page, unseen, to be measured again.
        <span key={name} data-chip data-out={!all && i >= fit ? "" : undefined}>
          <i style={{ background: techColor(name) }} aria-hidden="true" />
          {name}
        </span>
      ))}
      {out > 0 && <span data-more>+{out}</span>}
    </span>
  );
}

/**
 * A repository in one line: name, technologies and when it last moved. It
 * opens into its description and links.
 */
export const RepoRow = memo(function RepoRow({
  repo,
  open,
  onToggle,
}: {
  repo: Repo;
  open: boolean;
  onToggle: (id: number) => void;
}) {
  const { lang, t } = useLocale();
  const panel = useId();
  const id = repo.name.toLowerCase();
  const project = isProjectId(id) ? id : null;
  const updated = new Intl.DateTimeFormat(lang, { month: "short", year: "numeric" }).format(new Date(repo.pushed_at));

  return (
    <li className="repo" data-open={open ? "" : undefined}>
      <button
        type="button"
        className="repo-head"
        aria-expanded={open}
        aria-controls={panel}
        onClick={() => onToggle(repo.id)}
      >
        <span className="repo-name">{repo.name}</span>
        {/* My projects know what they are made with better than GitHub's count of bytes. */}
        <Chips names={project ? PROJECTS[project].stack : repo.langs} all={open} />
        <span className="repo-date">{updated}</span>
        <Plus size={18} aria-hidden="true" className="repo-plus" />
      </button>
      <div id={panel} className="repo-panel" inert={!open}>
        <div>
          <p className="repo-text">{repo.description ?? t.repos.empty}</p>
          <p className="repo-links">
            <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="pill">
              {t.repos.open}
              {repo.stargazers_count > 0 && (
                <span className="repo-stars">
                  <Star size={15} aria-hidden="true" /> {repo.stargazers_count}
                </span>
              )}
            </a>
            {project ? (
              <DemoLink id={project} className="pill pill-ghost">
                {t.repos.live}
              </DemoLink>
            ) : (
              repo.homepage && (
                <a href={repo.homepage} target="_blank" rel="noopener noreferrer" className="pill pill-ghost">
                  {t.repos.live} <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              )
            )}
          </p>
        </div>
      </div>
    </li>
  );
});
