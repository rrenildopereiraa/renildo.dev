"use client";

import { type PointerEvent, useState } from "react";

type Part = { label: string; value: number };

// one color in four steps, from the biggest part down; put the rest in an "Other" part
const COLORS = [
  { stroke: "s:accent", fill: "bg:accent" },
  { stroke: "s:accent/70", fill: "bg:accent/70" },
  { stroke: "s:accent/45", fill: "bg:accent/45" },
  { stroke: "s:accent/25", fill: "bg:accent/25" },
];

const GAP = 1.5;

// what changes comes into focus: put it on an element whose key is the text
const SWAP = "d:ib tp:a tdu:200 ttf:out-quart @st:o:40 @st:s:95 @st:f-b:xs @prm:tp:none";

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
    // a finger leaves as it lifts, so what it picked stays
    onPointerLeave: (event: PointerEvent) => event.pointerType === "mouse" && setPicked(null),
  });

  return (
    <div
      role="group"
      aria-label={label}
      // moving on to another part is not leaving
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setPicked(null)}
      className="w:100% p:4 @sm:p:5 br:xl bw:1 bs:s bc:border bg:surface bs-o:raised c:text us:none"
    >
      <p aria-hidden className="fs:xs c:text-dim">
        <span key={shown.label} className={SWAP}>
          {shown.label}
        </span>
      </p>
      <p aria-hidden className="mt:1 fs:3xl fw:500 lh:2 fvn:tn">
        <span key={shown.label} className={SWAP}>
          {shown.value.toLocaleString("en")}
        </span>
      </p>
      <div className="d:f ai:c g:5 @sm:g:10 mt:5">
        <svg aria-hidden viewBox="0 0 100 100" className="fs:0 w:28 @sm:w:44 h:28 @sm:h:44">
          {shares.map((part, index) => (
            <circle
              key={part.label}
              cx={50}
              cy={50}
              r={43}
              fill="none"
              transform="rotate(-90 50 50)"
              strokeWidth={14}
              pathLength={100}
              strokeDasharray={`${part.size - GAP} 100`}
              strokeDashoffset={-part.start}
              className={`tp:o tdu:150 @prm:tp:none ${part.stroke} ${picked === null || picked === index ? "" : "o:50"}`}
              {...pick(index)}
            />
          ))}
        </svg>
        <div className="f:1 min-w:0">
          {shares.map((part, index) => (
            <button
              key={part.label}
              type="button"
              aria-label={`${part.label}: ${part.value.toLocaleString("en")}, ${Math.round(part.size)}%`}
              onFocus={() => setPicked(index)}
              className={`d:f ai:c g:2 w:100% h:8 @sm:h:10 px:2 br:md fs:xs @sm:fs:sm ta:l tp:c tdu:150 @prm:tp:none fv:os:s fv:ow:2 fv:oc:accent ${picked === index ? "bg:text/5" : ""}`}
              {...pick(index)}
            >
              <span className={`w:2 h:2 br:xs ${part.fill}`} />
              <span className="f:1 c:text-dim">{part.label}</span>
              <span className="c:text fvn:tn">{Math.round(part.size)}%</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
