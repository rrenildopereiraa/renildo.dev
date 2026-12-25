"use client";

import { type ReactNode, useState } from "react";
import styles from "./code-block.module.css";

// comments, strings and keywords, in that order; the rest stays plain
const TOKENS =
  /(\/\/.*)|(".*?"|'.*?'|`.*?`)|\b(async|await|const|else|export|for|from|function|if|import|let|new|return|throw|type)\b/g;

function paint(line: string) {
  const parts: ReactNode[] = [];
  let end = 0;
  for (const match of line.matchAll(TOKENS)) {
    const color = match[1] ? styles.comment : match[2] ? styles.string : styles.keyword;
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
    <div className={styles.root}>
      <div className={styles.head}>
        <span>{title}</span>
        <button type="button" onClick={copy} className={styles.copy}>
          <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <pre tabIndex={0} aria-label={title} className={styles.scroll}>
        <code className={styles.lines}>
          {code.split("\n").map((line, index) => (
            <span
              key={index}
              className={`${styles.line} ${highlight.includes(index + 1) ? styles.marked : ""}`}
            >
              <span aria-hidden className={styles.number}>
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
