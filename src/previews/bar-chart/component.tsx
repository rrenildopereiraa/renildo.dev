"use client";

import { useState } from "react";

type Bar = { label: string; value: number };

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
      className="w:80 max-w:100% p:5 br:xl bw:1 bs:s bc:border bg:surface bs-o:raised c:text us:none"
    >
      <p aria-hidden className="fs:xs c:text-dim">
        {shown.label}
      </p>
      <p aria-hidden className="mt:1 fs:xxl fw:500 lh:2 fvn:tn">
        {shown.value.toLocaleString("en")}
      </p>
      <div className="d:f h:32 mt:5 bbw:1 bs:s bc:border">
        {bars.map((bar, index) => (
          <button
            key={bar.label}
            type="button"
            aria-label={`${bar.label}: ${bar.value.toLocaleString("en")}`}
            onPointerEnter={() => setPicked(index)}
            onPointerLeave={(event) => event.pointerType === "mouse" && setPicked(null)}
            onFocus={() => setPicked(index)}
            onBlur={() => setPicked(null)}
            className="d:f ai:fe f:1 min-w:0 h:100% px:1 br:sm fv:os:s fv:ow:2 fv:oc:accent"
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
