/** A public repository, already checked, as the activity list shows it. */
export interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  /** The published site, when there is one. */
  homepage: string | null;
  pushed_at: string;
  stargazers_count: number;
  langs: string[];
}
