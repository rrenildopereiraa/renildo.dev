"use client";

import { Tabs as Base } from "@base-ui/react/tabs";
import { type PointerEvent, type ReactNode, useRef, useState } from "react";
import styles from "./tabs.module.css";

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
    <Base.Root value={value} onValueChange={setValue} className={styles.root}>
      <Base.List
        aria-label={label}
        onPointerDown={(event) => {
          if (event.button === 0) start.current = event.clientX;
        }}
        onPointerMove={drag}
        onPointerUp={drop}
        onPointerCancel={drop}
        onPointerLeave={() => middle === null && drop()}
        className={styles.list}
      >
        {tabs.map((tab) => (
          <Base.Tab
            key={tab.label}
            value={tab.label}
            className={`${styles.tab} ${tab.label === value ? styles.on : styles.off}`}
          >
            {tab.label}
          </Base.Tab>
        ))}
        <Base.Indicator
          className={`${styles.thumb} ${middle === null ? styles.settled : styles.held}`}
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
        <Base.Panel key={tab.label} value={tab.label} className={styles.panel}>
          {tab.content}
        </Base.Panel>
      ))}
    </Base.Root>
  );
}
