"use client";

import { type ReactNode, useState } from "react";

// Colors to add to stylecent.config.mjs, under `theme.colors`:
//   surface:    { light: "#ffffff", dark: "#1a1d2e" }
//   text:       { light: "#1b1e33", dark: "#e7e9f6" }
//   "text-dim": { light: "#6b7192", dark: "#949ac0" }
//   accent:     { light: "#5d68cc", dark: "#bec6f2" }

// comments, strings and keywords, in that order; the rest stays plain
const TOKENS =
  /(\/\/.*)|(".*?"|'.*?'|`.*?`)|\b(async|await|const|else|export|for|from|function|if|import|let|new|return|throw|type)\b/g;

function paint(line: string) {
  const parts: ReactNode[] = [];
  let end = 0;
  for (const match of line.matchAll(TOKENS)) {
    const color = match[1] ? "c:text-dim" : match[2] ? "c:accent" : "fw:700";
    parts.push(
      line.slice(end, match.index),
      <span key={match.index} className={color}>
        {match[0]}
      </span>,
    );
    end = match.index + match[0].length;
  }
  return [...parts, line.slice(end)];
}

type CodeBlockProps = { code: string; title: string; highlight?: number[] };

/** <CodeBlock title="hello.ts" code={source} highlight={[2]} /> */
export function CodeBlock({ code, title, highlight = [] }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w:100% o:h br:xl bw:1 bc:text/15 bg:surface c:text">
      <div className="d:f ai:c jc:sb g:2 h:10 pl:4 pr:1 bbw:1 bc:text/15 fs:xs fw:500">
        <span>{title}</span>
        <button
          type="button"
          onClick={copy}
          className="h:8 px:3 br:lg c:text-dim fs:xs fw:500 us:none h:c:text fv:os:s fv:ow:2 fv:oo:-2 fv:oc:accent"
        >
          <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <pre
        tabIndex={0}
        aria-label={title}
        className="ox:auto py:3 ff:m fs:xs lh:5 ow:0 fv:os:s fv:ow:2 fv:oo:-2 fv:oc:accent"
      >
        <code className="d:b w:fc min-w:100% ff:m">
          {code.split("\n").map((line, index) => (
            <span
              key={index}
              className={`d:b pr:4 ws:p ${highlight.includes(index + 1) ? "bg:accent/15" : ""}`}
            >
              <span aria-hidden className="d:ib w:10 pr:4 ta:r c:text-dim us:none">
                {index + 1}
              </span>
              {line ? paint(line) : " "}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
