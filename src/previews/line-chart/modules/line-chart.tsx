"use client";

import { type KeyboardEvent, type PointerEvent, useState } from "react";
import styles from "./line-chart.module.css";

type Series = { label: string; values: number[] };

const COLORS = [
  { stroke: styles.indigo, fill: styles.indigoFill },
  { stroke: styles.orange, fill: styles.orangeFill },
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
    <div className={styles.root}>
      <div aria-hidden className={styles.legend}>
        {series.map((line, index) => (
          <span key={line.label} className={styles.item}>
            <span className={`${styles.key} ${COLORS[index].fill}`} />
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
        className={styles.plot}
      >
        {[0, 0.5, 1].map((part) => (
          <div key={part} aria-hidden>
            <span className={styles.rule} style={{ bottom: `${part * 100}%` }} />
            <span className={styles.tick} style={{ top: `${100 - part * 100}%` }}>
              {(top * part).toLocaleString("en")}
            </span>
          </div>
        ))}
        {picked !== null && <span className={styles.cursor} style={{ left: `${x(picked)}%` }} />}
        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className={styles.svg}>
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
            className={`${styles.dot} ${COLORS[index].fill}`}
            style={{ left: `${x(shown)}%`, bottom: `${(line.values[shown] / top) * 100}%` }}
          />
        ))}
        {picked !== null && (
          // slides from its left edge to its right one, so it never leaves the chart
          <div
            aria-live={live ? "polite" : "off"}
            className={styles.tip}
            style={{ left: `${x(picked)}%`, translate: `${-x(picked)}%` }}
          >
            <p className={styles.heading}>{points[picked]}</p>
            {series.map((line, index) => (
              <p key={line.label} className={styles.row}>
                <span className={`${styles.key} ${COLORS[index].fill}`} />
                <span className={styles.strong}>{line.values[picked].toLocaleString("en")}</span>
                <span className={styles.quiet}>{line.label}</span>
              </p>
            ))}
          </div>
        )}
      </div>
      <div aria-hidden className={styles.labels}>
        <span>{points[0]}</span>
        <span>{points[last]}</span>
      </div>
    </div>
  );
}
