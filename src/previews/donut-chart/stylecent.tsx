"use client";

import { useState } from "react";

// Colors to add to stylecent.config.mjs, under `theme.colors`:
//   text:       { light: "#1b1e33", dark: "#e7e9f6" }
//   "text-dim": { light: "#6b7192", dark: "#949ac0" }
//   accent:     { light: "#5d68cc", dark: "#bec6f2" }

type Part = { label: string; value: number };

// four colors that stay apart for color-blind readers; put the rest in an "Other" part
const COLORS = [
  { stroke: "s:indigo", fill: "bg:indigo" },
  { stroke: "s:orange-7", fill: "bg:orange-7" },
  { stroke: "s:cyan-7", fill: "bg:cyan-7" },
  { stroke: "s:pink", fill: "bg:pink" },
];

const GAP = 0.8;

/** <DonutChart label="Browsers" parts={[{ label: "Safari", value: 62 }]} /> */
export function DonutChart({ label, parts }: { label: string; parts: Part[] }) {
  const [picked, setPicked] = useState<number | null>(null);

  const total = parts.reduce((sum, part) => sum + part.value, 0);
  const shares = parts.map((part, index) => ({
    ...part,
    ...COLORS[index % COLORS.length],
    size: (part.value / total) * 100,
    start: (parts.slice(0, index).reduce((sum, { value }) => sum + value, 0) / total) * 100,
  }));
  const shown = picked === null ? { label, value: total } : parts[picked];

  const pick = (index: number) => ({
    onPointerEnter: () => setPicked(index),
    onPointerLeave: () => setPicked(null),
  });

  return (
    <div role="group" aria-label={label} className="d:f fw:w ai:c jc:c g:6 c:text us:none">
      <div className="p:r w:36 h:36">
        <svg aria-hidden viewBox="0 0 100 100" className="w:100% h:100%">
          {shares.map((part, index) => (
            <circle
              key={part.label}
              cx={50}
              cy={50}
              r={42}
              fill="none"
              transform="rotate(-90 50 50)"
              strokeWidth={13}
              pathLength={100}
              strokeDasharray={`${part.size - GAP} 100`}
              strokeDashoffset={-part.start}
              className={`tp:o tdu:200 @prm:tp:none ${part.stroke} ${picked === null || picked === index ? "" : "o:30"}`}
              {...pick(index)}
            />
          ))}
        </svg>
        <div aria-hidden className="p:a i:0 d:f fd:c ai:c jc:c pe:none">
          <span className="fs:xl fw:600 lh:2">{shown.value.toLocaleString("en")}</span>
          <span className="fs:xs c:text-dim">{shown.label}</span>
        </div>
      </div>
      <div className="d:f fd:c">
        {shares.map((part, index) => (
          <button
            key={part.label}
            type="button"
            aria-label={`${part.label}: ${part.value.toLocaleString("en")}, ${Math.round(part.size)}%`}
            onFocus={() => setPicked(index)}
            onBlur={() => setPicked(null)}
            className="c:text d:f ai:c g:2 w:36 py:1 px:2 br:md fs:xs ta:l h:bg:text/5 fv:os:s fv:ow:2 fv:oc:accent"
            {...pick(index)}
          >
            <span className={`w:2 h:2 br:xs ${part.fill}`} />
            <span className="f:1">{part.label}</span>
            <span className="fw:600 fvn:tn">{Math.round(part.size)}%</span>
          </button>
        ))}
      </div>
    </div>
  );
}
