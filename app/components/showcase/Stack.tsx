import type { ComponentProps } from "react";

/** "React · TypeScript · …", with never a dot at the start of a line. */
export function Stack({ names, ...rest }: { names: readonly string[] } & ComponentProps<"p">) {
  return (
    <p dir="ltr" {...rest}>
      {names.flatMap((name, i) => [
        i ? " " : null,
        <span key={name} style={{ whiteSpace: "nowrap" }}>
          {i < names.length - 1 ? `${name} ·` : name}
        </span>,
      ])}
    </p>
  );
}
