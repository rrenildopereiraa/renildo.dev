"use client";

import { useState } from "react";
import styles from "./donut-chart.module.css";

type Part = { label: string; value: number };

// four colors that stay apart for color-blind readers; put the rest in an "Other" part
const COLORS = [
  { stroke: styles.indigo, fill: styles.indigoFill },
  { stroke: styles.orange, fill: styles.orangeFill },
  { stroke: styles.cyan, fill: styles.cyanFill },
  { stroke: styles.pink, fill: styles.pinkFill },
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
    <div role="group" aria-label={label} className={styles.root}>
      <div className={styles.ring}>
        <svg aria-hidden viewBox="0 0 100 100" className={styles.svg}>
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
              className={`${styles.part} ${part.stroke} ${picked === null || picked === index ? "" : styles.faded}`}
              {...pick(index)}
            />
          ))}
        </svg>
        <div aria-hidden className={styles.center}>
          <span className={styles.total}>{shown.value.toLocaleString("en")}</span>
          <span className={styles.name}>{shown.label}</span>
        </div>
      </div>
      <div className={styles.legend}>
        {shares.map((part, index) => (
          <button
            key={part.label}
            type="button"
            aria-label={`${part.label}: ${part.value.toLocaleString("en")}, ${Math.round(part.size)}%`}
            onFocus={() => setPicked(index)}
            onBlur={() => setPicked(null)}
            className={styles.row}
            {...pick(index)}
          >
            <span className={`${styles.swatch} ${part.fill}`} />
            <span className={styles.grow}>{part.label}</span>
            <span className={styles.share}>{Math.round(part.size)}%</span>
          </button>
        ))}
      </div>
    </div>
  );
}
