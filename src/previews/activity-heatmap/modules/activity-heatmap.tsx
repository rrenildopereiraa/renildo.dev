"use client";

import { type KeyboardEvent, type PointerEvent, useState } from "react";
import styles from "./activity-heatmap.module.css";

type Day = { date: string; count: number };

const LEVELS = [styles.none, styles.low, styles.medium, styles.high, styles.top];

// a day's square and the gap after it, in pixels
const STEP = 16;

const KEYS: Record<string, number> = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 };

const format = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Date(date).toLocaleDateString("en", { ...options, timeZone: "UTC" });

/** <ActivityHeatmap days={[{ date: "2026-03-01", count: 4 }]} unit="commits" /> */
export function ActivityHeatmap({ days, unit }: { days: Day[]; unit: string }) {
  const [picked, setPicked] = useState<number | null>(null);

  // read out for the keyboard only, or it would talk over every move of the pointer
  const [live, setLive] = useState(false);

  const most = Math.max(1, ...days.map((day) => day.count));
  const total = days.reduce((sum, day) => sum + day.count, 0);
  const offset = new Date(days[0].date).getUTCDay();
  const day = picked === null ? undefined : days[picked];

  const months = days.flatMap(({ date }, index) =>
    date.endsWith("-01") ? [{ date, left: Math.ceil((index + offset) / 7) * STEP }] : [],
  );

  const point = (event: PointerEvent<HTMLElement>) => {
    setLive(false);
    const index = (event.target as HTMLElement).dataset.index;
    if (index) setPicked(Number(index));
  };

  const move = (event: KeyboardEvent) => {
    const step = KEYS[event.key];
    if (!step) return;
    event.preventDefault();
    setLive(true);
    setPicked(Math.min(days.length - 1, Math.max(0, (picked ?? days.length - 1 - step) + step)));
  };

  return (
    <div className={styles.root}>
      <p aria-live={live ? "polite" : "off"} className={styles.summary}>
        <span className={styles.strong}>
          {day ? day.count : total} {unit}
        </span>{" "}
        {day
          ? format(day.date, { weekday: "long", day: "numeric", month: "long" })
          : `in ${days.length} days`}
      </p>
      <div>
        <div aria-hidden className={styles.months}>
          {months.map(({ date, left }) => (
            <span key={date} className={styles.month} style={{ left }}>
              {format(date, { month: "short" })}
            </span>
          ))}
        </div>
        <div
          role="group"
          aria-label={`${unit} per day. Use the arrow keys to read each day.`}
          tabIndex={0}
          onPointerDown={point}
          onPointerMove={point}
          onPointerLeave={(event) => event.pointerType === "mouse" && setPicked(null)}
          onKeyDown={move}
          onBlur={() => setPicked(null)}
          className={styles.grid}
        >
          {days.map(({ date, count }, index) => (
            <span
              key={date}
              data-index={index}
              className={`${styles.day} ${LEVELS[Math.ceil((count / most) * 4)]} ${index === picked ? styles.picked : ""}`}
              style={index === 0 ? { gridRowStart: offset + 1 } : undefined}
            />
          ))}
        </div>
      </div>
      <div aria-hidden className={styles.legend}>
        <span className={styles.less}>Less</span>
        {LEVELS.map((level) => (
          <span key={level} className={`${styles.day} ${level}`} />
        ))}
        <span className={styles.more}>More</span>
      </div>
    </div>
  );
}
