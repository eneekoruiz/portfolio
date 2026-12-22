import { Fragment } from "react";
import { titleWords, type TitleWord } from "../../lib/titles";

/** A title cut into words and letters, ready to be dressed and moved. */
export function TitleWords({ text, words }: { text?: string; words?: TitleWord[] }) {
  return (words ?? titleWords(text ?? "")).map((word, i) => (
    <Fragment key={i}>
      {i > 0 && !word.glued ? " " : null}
      <span className="title-word" data-accent={word.accent ? "" : undefined}>
        {word.units.map((unit, u) => (
          <span key={u} data-letter className="title-letter">
            {unit}
          </span>
        ))}
      </span>
    </Fragment>
  ));
}
