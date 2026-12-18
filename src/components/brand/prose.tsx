import type { ReactNode } from "react";

/** `[word](light)` or `[word](light/dark)` becomes a small color chip before the word. */
const CHIP = /\[([^\]]+)\]\(([^)/]+)(?:\/([^)]+))?\)/g;

const SWATCH = "d:if va:m w:2 h:2 mr:1 br:xs bw:1 bs:s bc:text-dim/40";

/** Prose with inline color chips, kept quiet so the text still reads first. */
export function Prose({ text }: { text: string }) {
  if (!text.includes("](")) return text;

  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(CHIP)) {
    const [whole, word, light, dark] = match;
    const index = match.index ?? 0;
    if (index > last) parts.push(text.slice(last, index));
    parts.push(
      <span key={index}>
        <span
          aria-hidden="true"
          className={SWATCH}
          style={{ background: `light-dark(${light}, ${dark ?? light})` }}
        />
        {word}
      </span>,
    );
    last = index + whole.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}
