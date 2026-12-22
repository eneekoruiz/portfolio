"use client";

import { useEffect } from "react";
import { EMAIL } from "../../data/links";

/** For whoever opens the console: they are the ones worth talking to. */
export function ConsoleNote() {
  useEffect(() => {
    console.log(
      `%cEneko Ruiz%c\nVeo que te gusta mirar bajo el capó. A mí también: hablemos.\n${EMAIL}`,
      "font: italic 32px Georgia, serif",
      "font: 14px/1.6 system-ui, sans-serif",
    );
  }, []);
  return null;
}
