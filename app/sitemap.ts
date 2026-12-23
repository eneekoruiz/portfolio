import type { MetadataRoute } from "next";
import { CLIENTS, REEL } from "./data/showcase";
import { DOMAIN } from "./data/links";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/curriculum", "/lab", ...[...REEL, ...CLIENTS].map((id) => `/work/${id}`)];
  return pages.map((path) => ({ url: `${DOMAIN}${path}`, changeFrequency: "monthly" }));
}
