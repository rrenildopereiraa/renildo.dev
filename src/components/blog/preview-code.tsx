"use client";

import { Button } from "@base-ui/react/button";
import { Tabs } from "@base-ui/react/tabs";
import { IconCheck, IconCopy } from "@tabler/icons-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Lines } from "@/components/ui/code-block.tsx";
import { FOCUS, Swap } from "@/components/ui/style.tsx";
import { MONO_STYLE } from "@/lib/fonts.ts";
import { SHEET } from "./sheet.ts";

type File = { name: string; code: string; lines: ReactNode[] };
type Version = { label: string; files: File[] };

const TAB = `${FOCUS} d:f ai:c h:7 px:3 br:md bw:1 bs:s fs:xs fw:500 ws:nw us:none c:p tp:c tdu:150 @prm:tp:none`;
const TAB_ON = "bg:surface bc:border bs-o:key c:text";
const TAB_OFF = "bg:transparent bc:transparent c:text-dim h:c:text";

/** A component's versions as tabs, each with its files. Copy takes the file on show. */
export function PreviewCode({ versions }: { versions: Version[] }) {
  const [label, setLabel] = useState(versions[0].label);
  const [fileIndex, setFileIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const version = versions.find((item) => item.label === label) ?? versions[0];
  const file = version.files[fileIndex] ?? version.files[0];

  const copy = async () => {
    await navigator.clipboard.writeText(file.code);
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Tabs.Root
      value={label}
      onValueChange={(next) => {
        setLabel(String(next));
        setFileIndex(0);
        setCopied(false);
      }}
    >
      <div className="d:f ai:c jc:sb g:2 py:1">
        <Tabs.List className="d:f g:1">
          {versions.map((item) => (
            <Tabs.Tab
              key={item.label}
              value={item.label}
              className={(state) => `${TAB} ${state.active ? TAB_ON : TAB_OFF}`}
            >
              {item.label}
            </Tabs.Tab>
          ))}
        </Tabs.List>
        <Button onClick={copy} aria-label={`Copy ${file.name}`} className={`${TAB} ${TAB_OFF} g:1`}>
          <Swap
            swapped={copied}
            from={<IconCopy aria-hidden className="w:4 h:4" />}
            to={<IconCheck aria-hidden className="w:4 h:4" />}
          />
          {copied ? "Copied" : "Copy"}
        </Button>
        <span aria-live="polite" className="p:a w:px h:px o:h">
          {copied ? "Copied" : ""}
        </span>
      </div>
      <Tabs.Panel value={label} className={SHEET}>
        <div className="d:f g:4 pl:calc(1rem+2px) pr:4 pt:3 fs:xs" style={MONO_STYLE}>
          {version.files.map((item) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={item === file}
              onClick={() => {
                setFileIndex(version.files.indexOf(item));
                setCopied(false);
              }}
              className={`${FOCUS} p:0 bw:0 br:sm bg:transparent ff:var(--font-geist-mono) fs:xs ws:nw c:p ${item === file ? "c:text" : "c:text-dim h:c:text"}`}
            >
              {item.name}
            </button>
          ))}
        </div>
        <Lines
          key={`${label}/${file.name}`}
          code={file.code}
          lines={file.lines}
          lineNumbers={false}
          maxLines={14}
          fill={false}
          animated
          outline={FOCUS}
        />
      </Tabs.Panel>
    </Tabs.Root>
  );
}
