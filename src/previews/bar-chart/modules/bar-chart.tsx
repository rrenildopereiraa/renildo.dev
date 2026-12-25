"use client";

import { useState } from "react";
import styles from "./bar-chart.module.css";

type Bar = { label: string; value: number };

/** The first round number at or above the highest bar. */
function ceiling(value: number) {
  const unit = 10 ** Math.floor(Math.log10(value));
  return ([1, 2, 4, 5, 8, 10].find((step) => step * unit >= value) ?? 10) * unit;
}

/** <BarChart label="Visits" bars={[{ label: "Mon", value: 120 }]} /> */
export function BarChart({ label, bars }: { label: string; bars: Bar[] }) {
  const [picked, setPicked] = useState<number | null>(null);

  const highest = Math.max(...bars.map((bar) => bar.value));
  const top = ceiling(highest);
  // with nothing picked, only the highest bar says its value
  const shown = picked ?? bars.findIndex((bar) => bar.value === highest);

  return (
    <div role="group" aria-label={label} className={styles.root}>
      <div className={styles.plot}>
        {[0, 0.5, 1].map((part) => (
          <div key={part} aria-hidden>
            <span className={styles.rule} style={{ bottom: `${part * 100}%` }} />
            <span className={styles.tick} style={{ top: `${100 - part * 100}%` }}>
              {(top * part).toLocaleString("en")}
            </span>
          </div>
        ))}
        <div className={styles.bars}>
          {bars.map((bar, index) => (
            <button
              key={bar.label}
              type="button"
              aria-label={`${bar.label}: ${bar.value.toLocaleString("en")}`}
              onPointerEnter={() => setPicked(index)}
              onPointerLeave={(event) => event.pointerType === "mouse" && setPicked(null)}
              onFocus={() => setPicked(index)}
              onBlur={() => setPicked(null)}
              className={styles.column}
            >
              <span className={`${styles.value} ${index === shown ? "" : styles.hidden}`}>
                {bar.value.toLocaleString("en")}
              </span>
              <span
                className={`${styles.bar} ${picked === null || picked === index ? "" : styles.faded}`}
                style={{ height: `${(bar.value / top) * 100}%` }}
              />
            </button>
          ))}
        </div>
      </div>
      <div aria-hidden className={styles.labels}>
        {bars.map((bar) => (
          <span key={bar.label} className={styles.label}>
            {bar.label}
          </span>
        ))}
      </div>
    </div>
  );
}
