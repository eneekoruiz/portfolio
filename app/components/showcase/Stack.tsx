import type { ComponentProps } from "react";

/** "React · TypeScript · …", with never a dot at the start of a line. */
export function Stack({ names, as: Tag = "p", ...rest }: { names: readonly string[]; as?: "p" | "dd" } & ComponentProps<"p">) {
  return (
    <Tag dir="ltr" {...(rest as object)}>
      {names.flatMap((name, i) => [
        i ? " " : null,
        <span key={name} style={{ whiteSpace: "nowrap" }}>
          {i < names.length - 1 ? `${name} ·` : name}
        </span>,
      ])}
    </Tag>
  );
}
