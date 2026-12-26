"use client";

import { useState } from "react";

type Bar = { label: string; value: number };

// what changes comes into focus: put it on an element whose key is the text
const SWAP = "d:ib tp:a tdu:200 ttf:out-quart @st:o:40 @st:s:95 @st:f-b:xs @prm:tp:none";

/** <BarChart label="Visits" bars={[{ label: "Mon", value: 120 }]} /> */
export function BarChart({ label, bars }: { label: string; bars: Bar[] }) {
  const [picked, setPicked] = useState<number | null>(null);

  const highest = Math.max(...bars.map((bar) => bar.value));
  const total = bars.reduce((sum, bar) => sum + bar.value, 0);
  const shown = picked === null ? { label, value: total } : bars[picked];

  return (
    <div
      role="group"
      aria-label={label}
      // moving on to another bar is not leaving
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
      <div className="d:f h:36 @sm:h:48 mt:5 bbw:1 bs:s bc:text/10">
        {bars.map((bar, index) => (
          <button
            key={bar.label}
            type="button"
            aria-label={`${bar.label}: ${bar.value.toLocaleString("en")}`}
            onPointerEnter={() => setPicked(index)}
            onPointerLeave={(event) => event.pointerType === "mouse" && setPicked(null)}
            onFocus={() => setPicked(index)}
            className="d:f ai:fe f:1 min-w:0 h:100% px:1 @sm:px:2 br:sm fv:os:s fv:ow:2 fv:oc:accent"
          >
            <span
              className={`d:b w:100% btr:sm tp:c tdu:150 @prm:tp:none ${picked === null || picked === index ? "bg:accent" : "bg:accent/25"}`}
              style={{ height: `${(bar.value / highest) * 100}%` }}
            />
          </button>
        ))}
      </div>
      <div aria-hidden className="d:f mt:2 fs:xs c:text-dim ta:c">
        {bars.map((bar) => (
          <span key={bar.label} className="f:1 min-w:0">
            {bar.label}
          </span>
        ))}
      </div>
    </div>
  );
}
