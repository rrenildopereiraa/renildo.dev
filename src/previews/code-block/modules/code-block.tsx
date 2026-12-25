"use client";

import { Tabs } from "@base-ui/react/tabs";
import { type ReactNode, useState } from "react";
import styles from "./code-block.module.css";

type File = { name: string; code: string; highlight?: number[] };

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

const Icon = ({ path }: { path: string }) => (
  <svg
    aria-hidden
    width={14}
    height={14}
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={path} />
  </svg>
);

/** <CodeBlock files={[{ name: "hello.ts", code: source, highlight: [2] }]} /> */
export function CodeBlock({ files }: { files: File[] }) {
  const [name, setName] = useState(files[0].name);
  const [copied, setCopied] = useState(false);
  const file = files.find((item) => item.name === name) ?? files[0];

  const copy = async () => {
    await navigator.clipboard.writeText(file.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Tabs.Root value={name} onValueChange={setName} className={styles.root}>
      <div className={styles.head}>
        <Tabs.List className={styles.tabs}>
          {files.map((item) => (
            <Tabs.Tab
              key={item.name}
              value={item.name}
              className={`${styles.tab} ${item === file ? styles.on : styles.off}`}
            >
              <Icon path="M9 2H4v12h8V5zM9 2v3h3" />
              {item.name}
            </Tabs.Tab>
          ))}
        </Tabs.List>
        <button type="button" onClick={copy} className={styles.copy}>
          <Icon path={copied ? "M3 8.5l3.5 3.5L13 4.5" : "M6 6h7v7H6zM10 6V3H3v7h3"} />
          <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      {/* without this, an iPhone enlarges the text of long lines */}
      <Tabs.Panel
        value={file.name}
        tabIndex={0}
        className={styles.scroll}
        style={{ WebkitTextSizeAdjust: "100%" }}
      >
        <pre className={styles.lines}>
          {file.code.split("\n").map((line, at) => (
            <span
              key={at}
              className={`${styles.line} ${file.highlight?.includes(at + 1) ? styles.marked : ""}`}
            >
              <span aria-hidden className={styles.number}>
                {at + 1}
              </span>
              {line ? paint(line) : " "}
            </span>
          ))}
        </pre>
      </Tabs.Panel>
    </Tabs.Root>
  );
}
