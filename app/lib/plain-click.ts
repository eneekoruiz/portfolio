import type { MouseEvent } from "react";

/** A click that asks for a new tab or window belongs to the browser. */
export const plainClick = (event: MouseEvent) =>
  event.button === 0 && !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey);
