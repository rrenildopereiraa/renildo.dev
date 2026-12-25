"use client";

import { useState } from "react";

// Colors to add to stylecent.config.mjs, under `theme.colors`:
//   surface:    { light: "#ffffff", dark: "#1a1d2e" }
//   text:       { light: "#1b1e33", dark: "#e7e9f6" }
//   "text-dim": { light: "#6b7192", dark: "#949ac0" }
//   accent:     { light: "#5d68cc", dark: "#bec6f2" }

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
    <div role="group" aria-label={label} className="w:100% c:text us:none">
      <div className="p:r h:48 ml:8">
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
        <div className="p:a i:0 d:f">
          {bars.map((bar, index) => (
            <button
              key={bar.label}
              type="button"
              aria-label={`${bar.label}: ${bar.value.toLocaleString("en")}`}
              onPointerEnter={() => setPicked(index)}
              onPointerLeave={(event) => event.pointerType === "mouse" && setPicked(null)}
              onFocus={() => setPicked(index)}
              onBlur={() => setPicked(null)}
              className="c:text p:r f:1 min-w:0 h:100% d:f fd:c jc:fe ai:c fv:os:s fv:ow:2 fv:oc:accent br:sm"
            >
              <span
                className={`px:1 bg:surface mb:1 fs:xs lh:1 fw:600 fvn:tn ${index === shown ? "" : "o:0"}`}
              >
                {bar.value.toLocaleString("en")}
              </span>
              <span
                className={`w:50% max-w:6 btr:sm bg:accent tor:b tp:ot tdu:500 ttf:eo @st:sy:0 @prm:tp:none ${picked === null || picked === index ? "" : "o:40"}`}
                style={{ height: `${(bar.value / top) * 100}%` }}
              />
            </button>
          ))}
        </div>
      </div>
      <div aria-hidden className="d:f ml:8 mt:2 fs:xs c:text-dim ta:c">
        {bars.map((bar) => (
          <span key={bar.label} className="f:1 min-w:0">
            {bar.label}
          </span>
        ))}
      </div>
    </div>
  );
}
