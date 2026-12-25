"use client";

import { Button } from "@base-ui/react/button";
import { Tabs } from "@base-ui/react/tabs";
import { IconCheck, IconCopy } from "@tabler/icons-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Lines } from "@/components/ui/code-block.tsx";
import { FOCUS, Swap } from "@/components/ui/style.tsx";
import { MONO_STYLE } from "@/lib/fonts.ts";

type File = { name: string; code: string; lines: ReactNode[] };
type Version = { label: string; files: File[] };

const TAB = `${FOCUS} d:f ai:c h:7 px:2 br:md bw:1 bs:s fs:xs fw:500 ws:nw us:none c:p tp:c tdu:150 @prm:tp:none @sm:px:3`;
const TAB_ON = "bg:surface bc:border bs-o:key c:text";
const TAB_OFF = "bg:transparent bc:transparent c:text-dim h:c:text";

const PREVIEW = "Preview";

/**
 * One panel and one row of tabs: the live component, then each version's code.
 * Copy takes the file on show.
 */
export function PreviewPanel({ versions, children }: { versions: Version[]; children: ReactNode }) {
  const [label, setLabel] = useState(PREVIEW);
  const [fileIndex, setFileIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const version = versions.find((item) => item.label === label);
  const file = version?.files[fileIndex];
  const live = !version;

  const copy = async () => {
    if (!file) return;
    await navigator.clipboard.writeText(file.code);
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Tabs.Root
      className="p:1 br:xl bw:1 bs:s bc:border bg:surface-2"
      value={label}
      onValueChange={(next) => {
        setLabel(String(next));
        setFileIndex(0);
        setCopied(false);
      }}
    >
      <div className="d:f ai:c jc:sb g:2 pb:1">
        <Tabs.List className="d:f g:1">
          {[PREVIEW, ...versions.map((item) => item.label)].map((item) => (
            <Tabs.Tab
              key={item}
              value={item}
              className={(state) => `${TAB} ${state.active ? TAB_ON : TAB_OFF}`}
            >
              {item}
            </Tabs.Tab>
          ))}
        </Tabs.List>
        {file && (
          <Button
            onClick={copy}
            aria-label={`Copy ${file.name}`}
            className={`${TAB} ${TAB_OFF} g:1`}
          >
            <Swap
              swapped={copied}
              from={<IconCopy aria-hidden className="w:4 h:4" />}
              to={<IconCheck aria-hidden className="w:4 h:4" />}
            />
            {copied ? "Copied" : "Copy"}
          </Button>
        )}
        <span aria-live="polite" className="p:a w:px h:px o:h">
          {copied ? "Copied" : ""}
        </span>
      </div>
      <div className="p:r o:h br:lg bw:1 bs:s bc:border bg:surface bs-o:key">
        {/* stays in place behind the code, so the panel keeps its height and the component its state */}
        <Tabs.Panel
          value={PREVIEW}
          keepMounted
          inert={!live}
          className={`${FOCUS} d:b ${live ? "" : "o:0"}`}
        >
          {children}
        </Tabs.Panel>
        {version && file && (
          <Tabs.Panel value={label} className={`${FOCUS} p:a i:0 d:f fd:c`}>
            <div className="d:f g:4 pl:calc(1rem+2px) pr:4 pt:3 fs:xs" style={MONO_STYLE}>
              {version.files.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={item === file}
                  onClick={() => {
                    setFileIndex(index);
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
              fill
              animated
              outline={FOCUS}
            />
          </Tabs.Panel>
        )}
      </div>
    </Tabs.Root>
  );
}
