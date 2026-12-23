import type { CSSProperties } from "react";

const TOKENS =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(async|await|break|case|catch|const|else|export|for|function|if|import|let|new|private|public|return|static|switch|throw|throws|try|while|false|true|null|this)\b/g;

/** A sample of code with its comments, strings and keywords told apart. */
export function Code({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let at = 0;
  for (const match of text.matchAll(TOKENS)) {
    parts.push(text.slice(at, match.index));
    const kind = match[1] ? "comment" : match[2] ? "string" : "keyword";
    parts.push(
      <span key={match.index} data-token={kind}>
        {match[0]}
      </span>,
    );
    at = match.index + match[0].length;
  }
  parts.push(text.slice(at));
  // Its longest line sets the size of the type, so it fits (see .code).
  const cols = Math.max(...text.split("\n").map((line) => line.length));
  return (
    <pre className="code" dir="ltr" style={{ "--cols": cols } as CSSProperties}>
      <code>{parts}</code>
    </pre>
  );
}
