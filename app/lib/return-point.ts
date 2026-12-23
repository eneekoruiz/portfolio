import type { ProjectId } from "../data/showcase";

/**
 * Where the reader was on the home page when they opened a case study. Kept
 * in memory on purpose: coming back lands on the same spot, while a fresh
 * load of the page starts from the top with its opening.
 */
export interface ReturnPoint {
  id: ProjectId;
  /** Null when they never were on the home page (a shared link). */
  scrollY: number | null;
}

let point: ReturnPoint | null = null;

export const setReturnPoint = (next: ReturnPoint | null) => {
  point = next;
};
export const getReturnPoint = () => point;
