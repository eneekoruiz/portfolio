import type { CSSProperties, ElementType } from "react";
import { PROJECTS, type ProjectId } from "../../data/showcase";
import { useLocale } from "../../i18n/LocaleProvider";
import { projectName } from "../../lib/project-name";

/**
 * The name of a project in its own face, one of the three the cover wears.
 * Word by word, because the transition carries each one to its next place.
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
  const { name, face } = PROJECTS[id];
  const said = projectName(id, t);
  const words = said.split(" ");
  return (
    <Tag
      className={`project-name ${className}`}
      data-face={face}
      data-told={name ? undefined : ""}
      dir="auto"
      style={{ "--long": Math.max(...words.map((word) => word.length)), "--letters": said.length } as CSSProperties}
    >
      {words.map((word, i) => (
        <span key={i}>
          {i > 0 && " "}
          <span data-word>{word}</span>
        </span>
      ))}
    </Tag>
  );
}
