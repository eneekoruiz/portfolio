"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { safeHomepage } from "../data/showcase";
import type { Repo } from "../types";

const OWNER = "eneekoruiz";
/** How many the list shows; its skeleton is this long too, so nothing jumps. */
export const REPOS_SHOWN = 8;

/** Whatever comes from outside is read field by field. */
function parseRepository(value: unknown): Repo | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const row = value as Record<string, unknown>;
  if (
    !Number.isSafeInteger(row.id) ||
    Number(row.id) <= 0 ||
    typeof row.name !== "string" ||
    !/^[\w.-]{1,100}$/.test(row.name) ||
    row.name === "." ||
    row.name === ".." ||
    row.fork === true ||
    !(row.description === null || typeof row.description === "string") ||
    typeof row.pushed_at !== "string" ||
    !Number.isFinite(Date.parse(row.pushed_at)) ||
    !Number.isSafeInteger(row.stargazers_count) ||
    Number(row.stargazers_count) < 0
  )
    return null;
  const url = `https://github.com/${OWNER}/${encodeURIComponent(row.name)}`;
  if (typeof row.html_url !== "string" || row.html_url.toLowerCase() !== url.toLowerCase()) return null;
  const listed = Array.isArray(row.all_languages) ? row.all_languages : [row.language];
  return {
    id: Number(row.id),
    name: row.name,
    description: row.description ? row.description.slice(0, 1024) : null,
    html_url: url,
    homepage: safeHomepage(row.homepage),
    pushed_at: row.pushed_at,
    stargazers_count: Number(row.stargazers_count),
    langs: [
      ...new Set(
        listed.filter((l): l is string => typeof l === "string" && l.length > 0 && l.length <= 64),
      ),
    ].slice(0, 30),
  };
}

const parseAll = (data: unknown): Repo[] => {
  if (!Array.isArray(data)) return [];
  const repos = data.slice(0, 100).map(parseRepository).filter((repo) => repo !== null);
  return [...new Map(repos.map((repo) => [repo.id, repo])).values()].slice(0, REPOS_SHOWN);
};

const CACHE_KEY = "gh-activity-v3";
const CACHE_MS = 30 * 60 * 1000;

function readCache(): Repo[] {
  try {
    const { at, repos } = JSON.parse(sessionStorage.getItem(CACHE_KEY) ?? "{}") as { at?: number; repos?: unknown };
    return at && Date.now() - at < CACHE_MS ? parseAll(repos) : [];
  } catch {
    return [];
  }
}

function writeCache(repos: Repo[]) {
  try {
    const rows = repos.map(({ langs, ...repo }) => ({ ...repo, all_languages: langs }));
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), repos: rows }));
  } catch {
    /* Private mode or a full quota: the next visit asks again. */
  }
}

/**
 * The latest public repositories: one request, asked before the reader gets
 * to the list or once the page is idle, and kept for the visit.
 */
export function useGitHubActivity() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [failed, setFailed] = useState(false);

  // Before the first paint, so coming back to the page finds it as it was.
  useLayoutEffect(() => setRepos(readCache()), []);

  useEffect(() => {
    if (readCache().length) return;
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout> | undefined;
    const load = async () => {
      observer.disconnect();
      clearTimeout(idle);
      timer = setTimeout(() => controller.abort(), 8000);
      try {
        const response = await fetch("/api/github/repos?per_page=12", { signal: controller.signal });
        const list = response.ok ? parseAll(await response.json()) : [];
        if (!list.length) throw new Error("No repositories");
        writeCache(list);
        setRepos(list);
      } catch {
        if (!disposed) setFailed(true);
      } finally {
        clearTimeout(timer);
      }
    };
    let disposed = false;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && void load(), {
      rootMargin: "600px 0px",
    });
    const section = document.getElementById("github");
    if (section) observer.observe(section);
    const idle = setTimeout(() => void load(), 4500);
    return () => {
      disposed = true;
      observer.disconnect();
      clearTimeout(idle);
      clearTimeout(timer);
      controller.abort();
    };
  }, []);

  return { repos, failed };
}
