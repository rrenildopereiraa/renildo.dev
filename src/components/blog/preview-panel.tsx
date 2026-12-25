"use client";

import { Button } from "@base-ui/react/button";
import { Tabs } from "@base-ui/react/tabs";
import { IconCheck, IconCopy } from "@tabler/icons-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Lines } from "@/components/ui/code-block.tsx";
import Select from "@/components/ui/select.tsx";
import { FOCUS, Swap } from "@/components/ui/style.tsx";
import { MONO_STYLE } from "@/lib/fonts.ts";

type File = { name: string; code: string; lines: ReactNode[] };
type Version = { label: string; files: File[] };

/** A pill split in parts by thin lines, like the site's nav. */
const PILL = "d:f ai:s h:8 o:h br:9999 bw:1 bs:s bc:rim bg:raised bs-o:key";
const LINE = "w:px my:2 bg:text-dim/40";
/** Drawn inside the part, since the pill clips what is outside it. */
const RING = "ow:0 fv:os:s fv:ow:2 fv:oo:-2 fv:oc:focus";
const PART = `${RING} d:f ai:c jc:c g:1 px:3 bw:0 br:9999 fs:xs fw:500 us:none c:p tp:c tdu:150 @prm:tp:none`;

/**
 * One panel for the live component and its code. On the code, a drop-down picks
 * the styling, and Copy takes the file on show.
 */
export function PreviewPanel({ versions, children }: { versions: Version[]; children: ReactNode }) {
  const [view, setView] = useState("preview");
  const [label, setLabel] = useState(versions[0].label);
  const [fileIndex, setFileIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const version = versions.find((item) => item.label === label) ?? versions[0];
  const file = version.files[fileIndex];
  const live = view === "preview";

  const copy = async () => {
    await navigator.clipboard.writeText(file.code);
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  const part = (state: { active: boolean }) =>
    `${PART} bg:transparent ${state.active ? "c:text" : "c:text-dim h:c:text"}`;

  return (
    <Tabs.Root
      value={view}
      onValueChange={(next) => setView(String(next))}
      className="p:1 br:xxl bw:1 bs:s bc:border bg:surface-2"
    >
      <div className="d:f ai:c jc:sb g:2 p:1 pb:2">
        <Tabs.List className={PILL}>
          <Tabs.Tab value="preview" className={part}>
            Preview
          </Tabs.Tab>
          <span aria-hidden className={LINE} />
          <Tabs.Tab value="code" className={part}>
            Code
          </Tabs.Tab>
        </Tabs.List>
        {!live && (
          <div className={PILL}>
            <Select
              ariaLabel="Styling"
              size="sm"
              shape="pill"
              align="end"
              focus={false}
              options={versions.map((item) => ({ value: item.label, label: item.label }))}
              value={label}
              onValueChange={(next) => {
                setLabel(next ?? versions[0].label);
                setFileIndex(0);
                setCopied(false);
              }}
              className={`${PART} w:auto h:100% bg:transparent bs-o:none c:text`}
            />
            <span aria-hidden className={LINE} />
            <Button
              onClick={copy}
              aria-label={`Copy ${file.name}`}
              className={`${PART} bg:transparent c:text-dim h:c:text`}
            >
              <Swap
                swapped={copied}
                from={<IconCopy aria-hidden className="w:4 h:4" />}
                to={<IconCheck aria-hidden className="w:4 h:4" />}
              />
            </Button>
          </div>
        )}
        <span aria-live="polite" className="p:a w:px h:px o:h">
          {copied ? "Copied" : ""}
        </span>
      </div>
      <div className="p:r o:h br:xl bw:1 bs:s bc:border bg:surface bs-o:key">
        {/* stays in place behind the code, so the panel keeps its height and the component its state */}
        <Tabs.Panel
          value="preview"
          keepMounted
          inert={!live}
          className={`${RING} d:b ${live ? "" : "o:0"}`}
        >
          {children}
        </Tabs.Panel>
        <Tabs.Panel value="code" className={live ? "d:none" : `${RING} p:a i:0 d:f fd:c`}>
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
      </div>
    </Tabs.Root>
  );
}
