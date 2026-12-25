"use client";

import { Tabs as Base } from "@base-ui/react/tabs";
import { type PointerEvent, type ReactNode, useRef, useState } from "react";

// Colors to add to stylecent.config.mjs, under `theme.colors`:
//   text:       { light: "#1b1e33", dark: "#e7e9f6" }
//   "text-dim": { light: "#6b7192", dark: "#949ac0" }
//   accent:     { light: "#5d68cc", dark: "#bec6f2" }
//   knob:       { light: "#ffffff", dark: "#3a3f5e" }

type Tab = { label: string; content: ReactNode };

// how far a finger goes before a press becomes a drag, in pixels
const SLOP = 4;

/** Press a tab and slide, and it follows: <Tabs label="Period" tabs={[{ label: "Day", content: <Day /> }]} /> */
export function Tabs({ label, tabs }: { label: string; tabs: Tab[] }) {
  const [value, setValue] = useState(tabs[0].label);
  // the middle of the thumb while it is dragged, from the left of the list
  const [middle, setMiddle] = useState<number | null>(null);
  const start = useRef<number | null>(null);

  const drag = (event: PointerEvent<HTMLElement>) => {
    if (start.current === null) return;
    if (middle === null && Math.abs(event.clientX - start.current) < SLOP) return;
    // keeps the drag going when the finger leaves the list
    if (middle === null) event.currentTarget.setPointerCapture(event.pointerId);

    const { left } = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - left;
    const items = [...event.currentTarget.querySelectorAll<HTMLElement>("[role=tab]")];
    const centers = items.map((item) => item.offsetLeft + item.offsetWidth / 2);
    setMiddle(Math.min(centers[centers.length - 1], Math.max(centers[0], x)));

    const distances = centers.map((center) => Math.abs(center - x));
    setValue(tabs[distances.indexOf(Math.min(...distances))].label);
  };

  const drop = () => {
    start.current = null;
    setMiddle(null);
  };

  return (
    <Base.Root value={value} onValueChange={setValue} className="w:100% c:text">
      <Base.List
        aria-label={label}
        onPointerDown={(event) => {
          if (event.button === 0) start.current = event.clientX;
        }}
        onPointerMove={drag}
        onPointerUp={drop}
        onPointerCancel={drop}
        onPointerLeave={() => middle === null && drop()}
        className="p:r d:f w:fc max-w:100% mx:auto p:1 br:9999 bg:accent/15 us:none ta:py"
      >
        {tabs.map((tab) => (
          <Base.Tab
            key={tab.label}
            value={tab.label}
            className={`p:r zi:10 h:8 px:4 br:9999 fs:xs fw:600 ws:nw tp:c tdu:150 @prm:tp:none fv:os:s fv:ow:2 fv:oc:accent ${tab.label === value ? "c:text" : "c:text-dim h:c:text"}`}
          >
            {tab.label}
          </Base.Tab>
        ))}
        <Base.Indicator
          className={`p:a l:0 t:1 h:8 br:9999 bg:knob bi-lg:b bs-o:md ${middle === null ? "tp:a tdu:300 ttf:eo @prm:tp:none" : "tp:ot tdu:50 s:105 @prm:tp:none"}`}
          style={{
            width: "var(--active-tab-width)",
            translate:
              middle === null
                ? "var(--active-tab-left)"
                : `calc(${middle}px - var(--active-tab-width) / 2)`,
          }}
        />
      </Base.List>
      {tabs.map((tab) => (
        <Base.Panel
          key={tab.label}
          value={tab.label}
          className="mt:2 ow:0 fv:os:s fv:ow:2 fv:oc:accent"
        >
          {tab.content}
        </Base.Panel>
      ))}
    </Base.Root>
  );
}
