import { PROJECTS, type OwnedId, type ProjectId } from "../data/showcase";
import type { Dictionary } from "../i18n/types";

/** What a project is called in one language: its own name, or what it is. */
export const projectName = (id: ProjectId, t: Dictionary) => PROJECTS[id].name ?? t.names[id as OwnedId];
