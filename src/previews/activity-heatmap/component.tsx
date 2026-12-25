"use client";

import { type KeyboardEvent, type PointerEvent, useState } from "react";

type Day = { date: string; count: number };

const LEVELS = ["bg:text/10", "bg:accent/25", "bg:accent/50", "bg:accent/75", "bg:accent"];

// a day's square and the gap after it, in pixels
const STEP = 16;

const KEYS: Record<string, number> = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 };

const format = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Date(date).toLocaleDateString("en", { ...options, timeZone: "UTC" });

// what changes comes into focus: put it on an element whose key is the text
const SWAP = "d:ib tp:a tdu:200 ttf:out-quart @st:o:40 @st:s:95 @st:f-b:xs @prm:tp:none";

/** <ActivityHeatmap label="Commits" days={[{ date: "2026-03-01", count: 4 }]} /> */
export function ActivityHeatmap({ label, days }: { label: string; days: Day[] }) {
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
    <div className="w:80 max-w:100% p:5 br:xl bw:1 bs:s bc:border bg:surface bs-o:raised c:text us:none">
      <div aria-live={live ? "polite" : "off"}>
        <p className="fs:xs c:text-dim">
          <span key={day?.date} className={SWAP}>
            {day ? format(day.date, { weekday: "long", day: "numeric", month: "long" }) : label}
          </span>
        </p>
        <p className="mt:1 fs:xxl fw:500 lh:2 fvn:tn">
          <span key={day ? day.count : "total"} className={SWAP}>
            {(day ? day.count : total).toLocaleString("en")}
          </span>
        </p>
      </div>
      {/* scrolls where the card is narrower than the days, with room for the outlines */}
      <div className="mt:4 mx:-1 mb:-1 p:1 ox:auto">
        <div aria-hidden className="p:r h:5 fs:xs lh:1 c:text-dim">
          {months.map(({ date, left }) => (
            <span key={date} className="p:a t:0" style={{ left }}>
              {format(date, { month: "short" })}
            </span>
          ))}
        </div>
        <div
          role="group"
          aria-label={`${label} per day. Use the arrow keys to read each day.`}
          tabIndex={0}
          onPointerDown={point}
          onPointerMove={point}
          onPointerLeave={(event) => event.pointerType === "mouse" && setPicked(null)}
          onKeyDown={move}
          onBlur={() => setPicked(null)}
          className="d:g gaf:c gtr:7 jc:fs g:1 br:sm ta:py fv:os:s fv:ow:2 fv:oo:4 fv:oc:accent"
        >
          {days.map(({ date, count }, index) => (
            <span
              key={date}
              data-index={index}
              className={`w:3 h:3 br:xs ${LEVELS[Math.ceil((count / most) * 4)]} ${index === picked ? "os:s ow:2 oo:1 oc:accent" : ""}`}
              style={index === 0 ? { gridRowStart: offset + 1 } : undefined}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
