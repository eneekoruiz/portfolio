import type { Lang } from "../../types";
import type { ProjectContent } from "../projects";
import { fr } from "./fr";
import { it } from "./it";
import { de } from "./de";
import { pt } from "./pt";
import { ca } from "./ca";
import { gl } from "./gl";
import { ja } from "./ja";
import { zh } from "./zh";
import { ar } from "./ar";
import { ru } from "./ru";
import { ko } from "./ko";
import { hi } from "./hi";
import { tr } from "./tr";
import { nl } from "./nl";
import { sv } from "./sv";
import { pl } from "./pl";
import { vi } from "./vi";

/** A project's case study text in one language; the badges are shared. */
export type ProjectText = Omit<ProjectContent, "techBadges">;
export type ProjectTexts = Record<string, ProjectText>;

export const PROJECT_TRANSLATIONS: Partial<Record<Lang, ProjectTexts>> = {
  fr, it, de, pt, ca, gl, ja, zh, ar, ru, ko, hi, tr, nl, sv, pl, vi,
};
