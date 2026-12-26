"use client";

import { type KeyboardEvent, type PointerEvent, useState } from "react";

type Series = { label: string; values: number[] };

const KEYS: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1 };

type LineChartProps = {
  label: string;
  points: string[];
  /** The line the chart is about. */
  now: Series;
  /** An earlier one, dashed behind it. */
  before?: Series;
};

// what changes comes into focus: put it on an element whose key is the text
const SWAP = "d:ib tp:a tdu:200 ttf:out-quart @st:o:40 @st:s:95 @st:f-b:xs @prm:tp:none";

// the marker glides from point to point
const FOLLOW = "tp:a tdu:200 ttf:out-quart @prm:tp:none";

/** <LineChart label="Visits" points={["Jan", "Feb"]} now={{ label: "2026", values: [3, 5] }} /> */
export function LineChart({ label, points, now, before }: LineChartProps) {
  const [picked, setPicked] = useState<number | null>(null);

  // read out for the keyboard only, or it would talk over every move of the pointer
  const [live, setLive] = useState(false);

  const last = points.length - 1;
  const shown = picked ?? last;
  const top = Math.max(...now.values, ...(before?.values ?? []));
  const x = (index: number) => (index / last) * 100;
  const y = (value: number) => 100 - (value / top) * 100;
  const line = ({ values }: Series) =>
    values.map((value, index) => `${x(index)},${y(value)}`).join(" ");

  const point = (event: PointerEvent<HTMLElement>) => {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    setLive(false);
    const index = Math.round(((event.clientX - left) / width) * last);
    setPicked(Math.min(last, Math.max(0, index)));
  };

  const move = (event: KeyboardEvent) => {
    const step = KEYS[event.key];
    if (!step) return;
    event.preventDefault();
    setLive(true);
    setPicked(Math.min(last, Math.max(0, shown + step)));
  };

  return (
    <div className="w:100% p:4 @sm:p:5 br:xl bw:1 bs:s bc:border bg:surface bs-o:raised c:text us:none">
      <div aria-live={live ? "polite" : "off"}>
        <p className="fs:xs c:text-dim">
          {label},{" "}
          <span key={shown} className={SWAP}>
            {points[shown]} {now.label}
          </span>
        </p>
        <p className="d:f ai:b g:2 mt:1 fs:3xl fw:500 lh:2 fvn:tn">
          <span key={shown} className={SWAP}>
            {now.values[shown].toLocaleString("en")}
          </span>
          {before && (
            <span key={`before ${shown}`} className={`${SWAP} fs:xs fw:400 c:text-dim`}>
              {before.values[shown].toLocaleString("en")} in {before.label}
            </span>
          )}
        </p>
      </div>
      <div
        role="group"
        aria-label={`${label}. Use the arrow keys to read each point.`}
        tabIndex={0}
        onPointerDown={point}
        onPointerMove={point}
        onPointerLeave={(event) => event.pointerType === "mouse" && setPicked(null)}
        onKeyDown={move}
        onBlur={() => setPicked(null)}
        className="p:r h:36 @sm:h:48 mt:5 bbw:1 bs:s bc:text/10 ta:py fv:os:s fv:ow:2 fv:oo:4 fv:oc:accent"
      >
        <svg
          aria-hidden
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          fill="none"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="p:a i:0 w:100% h:100% o:v"
        >
          <polygon points={`0,100 ${line(now)} 100,100`} className="f:accent/10" />
          {before && (
            <polyline
              points={line(before)}
              strokeDasharray="1 5"
              vectorEffect="non-scaling-stroke"
              className="s:text-dim"
            />
          )}
          <polyline points={line(now)} vectorEffect="non-scaling-stroke" className="s:accent" />
        </svg>
        <span
          aria-hidden
          className={`p:a t:0 b:0 w:px bg:accent/40 ${FOLLOW} ${picked === null ? "o:0" : ""}`}
          style={{ left: `${x(shown)}%` }}
        />
        <span
          aria-hidden
          className={`p:a w:3 h:3 ml:calc(-6px) mt:calc(-6px) br:9999 bw:2 bs:s bc:surface bg:accent ${FOLLOW}`}
          style={{ left: `${x(shown)}%`, top: `${y(now.values[shown])}%` }}
        />
      </div>
      <div aria-hidden className="d:f jc:sb mt:2 fs:xs c:text-dim">
        <span>{points[0]}</span>
        <span>{points[last]}</span>
      </div>
    </div>
  );
}
