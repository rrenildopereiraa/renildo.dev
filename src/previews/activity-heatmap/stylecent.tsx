"use client";

import { type KeyboardEvent, type PointerEvent, useState } from "react";

// Colors to add to stylecent.config.mjs, under `theme.colors`:
//   text:       { light: "#1b1e33", dark: "#e7e9f6" }
//   "text-dim": { light: "#6b7192", dark: "#949ac0" }
//   accent:     { light: "#5d68cc", dark: "#bec6f2" }

type Day = { date: string; count: number };

const LEVELS = ["bg:text/10", "bg:accent/30", "bg:accent/55", "bg:accent/80", "bg:accent"];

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
    <div className="d:f fd:c g:3 c:text us:none">
      <p aria-live={live ? "polite" : "off"} className="fs:xs c:text-dim">
        <span className="c:text fw:600">
          {day ? day.count : total} {unit}
        </span>{" "}
        {day
          ? format(day.date, { weekday: "long", day: "numeric", month: "long" })
          : `in ${days.length} days`}
      </p>
      <div>
        <div aria-hidden className="p:r h:4 fs:xs lh:1 c:text-dim">
          {months.map(({ date, left }) => (
            <span key={date} className="p:a t:0" style={{ left }}>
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
          className="d:g gaf:c gtr:7 g:1 br:sm ta:py fv:os:s fv:ow:2 fv:oo:4 fv:oc:accent"
        >
          {days.map(({ date, count }, index) => (
            <span
              key={date}
              data-index={index}
              className={`w:3 h:3 br:sm ${LEVELS[Math.ceil((count / most) * 4)]} ${index === picked ? "os:s ow:2 oc:text" : ""}`}
              style={index === 0 ? { gridRowStart: offset + 1 } : undefined}
            />
          ))}
        </div>
      </div>
      <div aria-hidden className="d:f ai:c jc:fe g:1 fs:xs c:text-dim">
        <span className="mr:1">Less</span>
        {LEVELS.map((level) => (
          <span key={level} className={`w:3 h:3 br:sm ${level}`} />
        ))}
        <span className="ml:1">More</span>
      </div>
    </div>
  );
}
