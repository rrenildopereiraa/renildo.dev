"use client";

import { type KeyboardEvent, type PointerEvent, useState } from "react";

// Colors to add to stylecent.config.mjs, under `theme.colors`:
//   surface:    { light: "#ffffff", dark: "#1a1d2e" }
//   text:       { light: "#1b1e33", dark: "#e7e9f6" }
//   "text-dim": { light: "#6b7192", dark: "#949ac0" }
//   accent:     { light: "#5d68cc", dark: "#bec6f2" }

type Series = { label: string; values: number[] };

const COLORS = [
  { stroke: "s:indigo", fill: "bg:indigo" },
  { stroke: "s:orange-7", fill: "bg:orange-7" },
];

const KEYS: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1 };

/** The first round number at or above the highest point. */
function ceiling(value: number) {
  const unit = 10 ** Math.floor(Math.log10(value));
  return ([1, 2, 4, 5, 8, 10].find((step) => step * unit >= value) ?? 10) * unit;
}

type LineChartProps = { label: string; points: string[]; series: Series[] };

/** <LineChart label="Visits" points={["Jan", "Feb"]} series={[{ label: "2026", values: [3, 5] }]} /> */
export function LineChart({ label, points, series }: LineChartProps) {
  const [picked, setPicked] = useState<number | null>(null);

  // read out for the keyboard only, or it would talk over every move of the pointer
  const [live, setLive] = useState(false);

  const last = points.length - 1;
  const top = ceiling(Math.max(...series.flatMap((line) => line.values)));
  const x = (index: number) => (index / last) * 100;
  const shown = picked ?? last;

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
    <div className="w:100% c:text us:none">
      <div aria-hidden className="d:f g:4 mb:4 fs:xs c:text-dim">
        {series.map((line, index) => (
          <span key={line.label} className="d:f ai:c g:2">
            <span className={`w:3 h:calc(2px) ${COLORS[index].fill}`} />
            {line.label}
          </span>
        ))}
      </div>
      <div
        role="group"
        aria-label={`${label}. Use the arrow keys to read each point.`}
        tabIndex={0}
        onPointerDown={point}
        onPointerMove={point}
        onPointerLeave={() => setPicked(null)}
        onKeyDown={move}
        onBlur={() => setPicked(null)}
        className="p:r h:44 ml:8 ta:py br:sm fv:os:s fv:ow:2 fv:oo:4 fv:oc:accent"
      >
        {[0, 0.5, 1].map((part) => (
          <div key={part} aria-hidden>
            <span className="p:a l:0 r:0 h:px bg:text/10" style={{ bottom: `${part * 100}%` }} />
            <span
              className="p:a r:100% mr:2 fs:xs lh:1 c:text-dim fvn:tn tty:-50%"
              style={{ top: `${100 - part * 100}%` }}
            >
              {(top * part).toLocaleString("en")}
            </span>
          </div>
        ))}
        {picked !== null && (
          <span className="p:a t:0 b:0 w:px bg:text/30" style={{ left: `${x(picked)}%` }} />
        )}
        <svg
          aria-hidden
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="p:a i:0 w:100% h:100% o:v"
        >
          {series.map((line, index) => (
            <polyline
              key={line.label}
              points={line.values
                .map((value, i) => `${x(i)},${100 - (value / top) * 100}`)
                .join(" ")}
              fill="none"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              className={COLORS[index].stroke}
            />
          ))}
        </svg>
        {series.map((line, index) => (
          <span
            key={line.label}
            className={`p:a w:3 h:3 ml:calc(-6px) mb:calc(-6px) br:9999 bw:2 bc:surface ${COLORS[index].fill}`}
            style={{ left: `${x(shown)}%`, bottom: `${(line.values[shown] / top) * 100}%` }}
          />
        ))}
        {picked !== null && (
          // slides from its left edge to its right one, so it never leaves the chart
          <div
            aria-live={live ? "polite" : "off"}
            className="p:a t:0 zi:10 px:3 py:2 br:lg bw:1 bc:text/15 bg:surface bs-o:md fs:xs ws:nw pe:none"
            style={{ left: `${x(picked)}%`, translate: `${-x(picked)}%` }}
          >
            <p className="mb:1 c:text-dim">{points[picked]}</p>
            {series.map((line, index) => (
              <p key={line.label} className="d:f ai:c g:2">
                <span className={`w:3 h:calc(2px) ${COLORS[index].fill}`} />
                <span className="fw:600 fvn:tn">{line.values[picked].toLocaleString("en")}</span>
                <span className="c:text-dim">{line.label}</span>
              </p>
            ))}
          </div>
        )}
      </div>
      <div aria-hidden className="d:f jc:sb ml:8 mt:2 fs:xs c:text-dim">
        <span>{points[0]}</span>
        <span>{points[last]}</span>
      </div>
    </div>
  );
}
