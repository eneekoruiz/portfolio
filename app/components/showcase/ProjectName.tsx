import type { ElementType } from "react";
import { PROJECTS, type ProjectId } from "../../data/showcase";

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
  const { name, face } = PROJECTS[id];
  return (
    <Tag className={`project-name ${className}`} data-face={face} dir="ltr">
      {name.split(" ").map((word, i) => (
        <span key={i}>
          {i > 0 && " "}
          <span data-word>{word}</span>
        </span>
      ))}
    </Tag>
  );
}
