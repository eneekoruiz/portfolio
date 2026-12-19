"use client";
import { useEffect, useState } from "react";
import type { RepoFull } from "../types";
import { safeHomepage } from "../data/live-urls";

const OWNER = "eneekoruiz";
function parseRepository(value: unknown): RepoFull | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const row = value as Record<string, unknown>;
  if (
    !Number.isSafeInteger(row.id) ||
    Number(row.id) <= 0 ||
    typeof row.name !== "string" ||
    !/^[\w.-]{1,100}$/.test(row.name) ||
    row.name === "." ||
    row.name === ".." ||
    typeof row.fork !== "boolean" ||
    !(row.description === null || typeof row.description === "string") ||
    !(row.language === null || typeof row.language === "string") ||
    typeof row.pushed_at !== "string" ||
    !Number.isFinite(Date.parse(row.pushed_at)) ||
    !Number.isSafeInteger(row.size) ||
    Number(row.size) < 0 ||
    !Number.isSafeInteger(row.stargazers_count) ||
    Number(row.stargazers_count) < 0
  )
    return null;
  const repositoryUrl = `https://github.com/${OWNER}/${encodeURIComponent(row.name)}`;
  if (
    typeof row.html_url !== "string" ||
    row.html_url.toLowerCase() !== repositoryUrl.toLowerCase()
  )
    return null;
  const primaryLanguage =
    typeof row.language === "string" ? row.language.slice(0, 64) : null;
  const languages = Array.isArray(row.all_languages)
    ? row.all_languages
        .filter(
          (language): language is string =>
            typeof language === "string" &&
            language.length > 0 &&
            language.length <= 64,
        )
        .slice(0, 30)
    : primaryLanguage
      ? [primaryLanguage]
      : [];
  return {
    id: Number(row.id),
    name: row.name,
    fork: row.fork,
    description:
      typeof row.description === "string"
        ? row.description.slice(0, 1024)
        : null,
    html_url: repositoryUrl,
    language:
      typeof row.language === "string" ? row.language.slice(0, 64) : null,
    pushed_at: row.pushed_at,
    size: Number(row.size),
    stargazers_count: Number(row.stargazers_count),
    homepage: safeHomepage(row.homepage),
    languages_url: `https://api.github.com/repos/${OWNER}/${encodeURIComponent(row.name)}/languages`,
    langs: languages.length
      ? [...new Set(languages)]
      : primaryLanguage
        ? [primaryLanguage]
        : [],
  };
}

const CACHE_KEY = "gh-activity-v2";
const CACHE_MS = 30 * 60 * 1000;

function readCache(): RepoFull[] | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const { at, repos } = JSON.parse(raw) as { at: number; repos: unknown };
    if (Date.now() - at > CACHE_MS || !Array.isArray(repos)) return null;
    const parsed = repos.map(parseRepository).filter((r): r is RepoFull => r !== null);
    return parsed.length ? parsed : null;
  } catch {
    return null;
  }
}

/**
 * Optional activity: one bounded request, started well before the reader
 * gets there (while they are still in the projects, or once the page is
 * idle), and kept for the session so coming back is instant.
 */
export function useGitHubActivity() {
  const [state, setState] = useState({
    repos: [] as RepoFull[],
    load: true,
    offline: false,
    errorMsg: "",
  });
  useEffect(() => {
    const section = document.getElementById("github");
    if (!section) {
      setState({ repos: [], load: false, offline: false, errorMsg: "" });
      return;
    }
    const cached = readCache();
    if (cached) {
      setState({ repos: cached, load: false, offline: false, errorMsg: "" });
      return;
    }
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout> | undefined;
    let disposed = false;
    let near = false;
    let started = false;
    const load = async () => {
      if (
        started ||
        disposed ||
        !near ||
        document.visibilityState !== "visible"
      )
        return;
      started = true;
      observer.disconnect();
      document.removeEventListener("visibilitychange", load);
      timer = setTimeout(() => controller.abort(), 8000);
      try {
        const response = await fetch("/api/github/repos?per_page=12", {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("Unavailable");
        const data: unknown = await response.json();
        if (!Array.isArray(data)) throw new Error("Invalid response");
        const seen = new Set<number>();
        const validated = data
          .slice(0, 100)
          .map(parseRepository)
          .filter((repo): repo is RepoFull => repo !== null)
          .filter((repo) => {
            if (seen.has(repo.id)) return false;
            seen.add(repo.id);
            return true;
          });
        if (data.length > 0 && validated.length === 0)
          throw new Error("Invalid response");
        const repos = validated.filter((repo) => !repo.fork).slice(0, 8);
        try {
          sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({
              at: Date.now(),
              repos: repos.map(({ langs, ...repo }) => ({ ...repo, all_languages: langs })),
            }),
          );
        } catch {
          /* Private mode or a full quota: the next visit simply refetches. */
        }
        if (!disposed)
          setState({
            repos,
            load: false,
            offline: false,
            errorMsg: "",
          });
      } catch {
        if (!disposed)
          setState({ repos: [], load: false, offline: true, errorMsg: "" });
      } finally {
        clearTimeout(timer);
      }
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        void load();
      },
      { rootMargin: "1600px 0px" },
    );
    observer.observe(section);
    // Or as soon as the page has settled, whichever comes first.
    const idle = window.setTimeout(() => {
      near = true;
      void load();
    }, 4500);
    document.addEventListener("visibilitychange", load);
    return () => {
      disposed = true;
      clearTimeout(idle);
      observer.disconnect();
      document.removeEventListener("visibilitychange", load);
      clearTimeout(timer);
      controller.abort();
    };
  }, []);
  return state;
}
