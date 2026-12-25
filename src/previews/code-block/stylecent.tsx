"use client";

import { Tabs } from "@base-ui/react/tabs";
import { type ReactNode, useState } from "react";

// Colors to add to stylecent.config.mjs, under `theme.colors`:
//   surface:    { light: "#ffffff", dark: "#1a1d2e" }
//   text:       { light: "#1b1e33", dark: "#e7e9f6" }
//   "text-dim": { light: "#6b7192", dark: "#949ac0" }
//   accent:     { light: "#5d68cc", dark: "#bec6f2" }

type File = { name: string; code: string; highlight?: number[] };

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
    <Tabs.Root
      value={name}
      onValueChange={setName}
      className="w:100% o:h br:xl bw:1 bc:text/15 bg:surface bs-o:sm c:text"
    >
      <div className="d:f ai:fe jc:sb g:2 pt:2 px:2 bg:accent/15">
        <Tabs.List className="d:f g:1 min-w:0">
          {files.map((item) => (
            <Tabs.Tab
              key={item.name}
              value={item.name}
              className={`d:f ai:c g:2 h:9 px:3 btr:lg fs:xs fw:500 us:none tp:c tdu:150 @prm:tp:none fv:os:s fv:ow:2 fv:oo:-2 fv:oc:accent ${item === file ? "bg:surface c:text" : "c:text-dim h:c:text"}`}
            >
              <Icon path="M9 2H4v12h8V5zM9 2v3h3" />
              {item.name}
            </Tabs.Tab>
          ))}
        </Tabs.List>
        <button
          type="button"
          onClick={copy}
          className="d:f ai:c g:1 h:7 px:2 mb:2 br:lg bw:1 bc:text/15 bg:surface bs-o:sm c:text fs:xs fw:500 us:none a:s:97 fv:os:s fv:ow:2 fv:oo:2 fv:oc:accent"
        >
          <Icon path={copied ? "M3 8.5l3.5 3.5L13 4.5" : "M6 6h7v7H6zM10 6V3H3v7h3"} />
          <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      {/* without this, an iPhone enlarges the text of long lines */}
      <Tabs.Panel
        value={file.name}
        tabIndex={0}
        className="ox:auto py:3 ff:m fs:xs lh:5 ow:0 fv:os:s fv:ow:2 fv:oo:-2 fv:oc:accent"
        style={{ WebkitTextSizeAdjust: "100%" }}
      >
        <pre className="d:b w:fc min-w:100% ff:m">
          {file.code.split("\n").map((line, at) => (
            <span
              key={at}
              className={`d:b pr:4 ws:p tp:c tdu:200 @prm:tp:none ${file.highlight?.includes(at + 1) ? "bg:accent/15" : ""}`}
            >
              <span aria-hidden className="d:ib w:10 pr:4 ta:r c:text-dim us:none">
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
