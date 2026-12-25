import type { ReactNode } from "react";
import { createHighlighter, type ThemeRegistration } from "shiki";

/** Placeholder colors the theme hands back, and the site's class for each. */
const CLASSES: Record<string, string> = {
  "#000001": "c:text-dim",
  "#000002": "c:accent",
};

/** Two quiet tones over the text color, so the code reads as part of the page. */
const theme: ThemeRegistration = {
  name: "renildo",
  type: "light",
  fg: "#000000",
  bg: "#ffffff",
  settings: [
    { settings: { foreground: "#000000", background: "#ffffff" } },
    {
      scope: ["comment", "punctuation", "keyword", "storage", "meta.brace"],
      settings: { foreground: "#000001" },
    },
    {
      scope: ["string", "constant", "support.constant", "keyword.other.unit"],
      settings: { foreground: "#000002" },
    },
  ],
};

const highlighter = createHighlighter({ themes: [theme], langs: ["tsx", "css"] });

/** Highlights code at build time, one node per line, for a code block. */
export async function highlight(code: string, lang: "tsx" | "css"): Promise<ReactNode[]> {
  const { tokens } = (await highlighter).codeToTokens(code, { lang, theme: "renildo" });

  return tokens.map((line, index) =>
    line.length === 0 ? (
      ""
    ) : (
      <span key={index}>
        {line.map((token) => {
          const color = CLASSES[token.color ?? ""];
          return color ? (
            <span key={token.offset} className={color}>
              {token.content}
            </span>
          ) : (
            token.content
          );
        })}
      </span>
    ),
  );
}
