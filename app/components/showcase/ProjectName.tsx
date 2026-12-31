import type { CSSProperties, ElementType } from "react";
import { PROJECTS, type ProjectId } from "../../data/showcase";
import { useLocale } from "../../i18n/LocaleProvider";
import { projectName } from "../../lib/project-name";

/** What a line never breaks: each word and, in Japanese, which has no spaces, what each «の» closes. */
const pieces = (name: string) => name.match(/[^ の]+の?/g) ?? [name];

/**
 * The name of a project in its own face, one of the three the cover wears. It
 * measures the room it has wherever it stands and is never wider: a long one
 * is set smaller (showcase.css). Word by word, because the transition carries
 * each one to its next place.
 */
export function ProjectName({
  id,
  as: Tag = "h3",
  className = "",
}: {
  id: ProjectId;
  as?: ElementType;
  className?: string;
}) {
  const { t } = useLocale();
  const { name, face, wide } = PROJECTS[id];
  const said = projectName(id, t);
  const words = pieces(said);
  return (
    <Tag
      className={`project-name ${className}`}
      data-face={face}
      data-told={name ? undefined : ""}
      dir="auto"
      style={
        {
          "--wide": wide ?? `calc(${Math.max(...words.map((word) => word.length))} * var(--glyph))`,
          "--letters": said.length,
        } as CSSProperties
      }
    >
      <span>
        {words.map((word, i) => (
          <span key={i}>
            {i > 0 && !words[i - 1].endsWith("の") && " "}
            <span data-word>{word}</span>
          </span>
        ))}
      </span>
    </Tag>
  );
}
