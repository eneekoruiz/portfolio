/** The sections of the page, in order: their ids are the anchors of the menus. */
export const SECTIONS = ["hero", "work", "experience", "about", "skills", "contact"] as const;

export type SectionId = (typeof SECTIONS)[number];
