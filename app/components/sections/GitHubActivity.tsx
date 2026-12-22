"use client";

import { useCallback, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { GITHUB } from "../../data/links";
import { REPOS_SHOWN, useGitHubActivity } from "../../hooks/useGitHubActivity";
import { useLocale } from "../../i18n/LocaleProvider";
import { RepoRow } from "./RepoRow";
import { Section } from "./Section";

/** What I have been working on lately, straight from GitHub. */
export function GitHubActivity() {
  const { t } = useLocale();
  const { repos, failed } = useGitHubActivity();
  const [open, setOpen] = useState<number | null>(null);
  const toggle = useCallback((id: number) => setOpen((now) => (now === id ? null : id)), []);

  return (
    <Section id="github" gesture="wind">
      {failed ? (
        <p className="repos-error">{t.repos.error}</p>
      ) : (
        <ul className="repos" aria-busy={repos.length === 0}>
          {repos.length > 0
            ? repos.map((repo) => <RepoRow key={repo.id} repo={repo} open={open === repo.id} onToggle={toggle} />)
            : Array.from({ length: REPOS_SHOWN }, (_, i) => <li key={i} className="repo-ghost" aria-hidden="true" />)}
        </ul>
      )}
      <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="more-link">
        {t.repos.more} <ArrowUpRight size={20} aria-hidden="true" />
      </a>
    </Section>
  );
}
