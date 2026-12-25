import { Meter } from "@base-ui/react/meter";

// Colors to add to stylecent.config.mjs, under `theme.colors`:
//   text:       { light: "#1b1e33", dark: "#e7e9f6" }
//   "text-dim": { light: "#6b7192", dark: "#949ac0" }
//   accent:     { light: "#5d68cc", dark: "#bec6f2" }

type GaugeProps = { value: number; label: string; min?: number; max?: number; unit?: string };

// the arc covers three quarters of the circle
const ARC = 75;

/** <Gauge label="Storage used" value={72} unit="%" /> */
export function Gauge({ value, label, min = 0, max = 100, unit = "" }: GaugeProps) {
  const share = Math.min(1, Math.max(0, (value - min) / (max - min)));
  const arc = {
    cx: 50,
    cy: 50,
    r: 44,
    fill: "none",
    strokeWidth: 8,
    strokeLinecap: "round" as const,
    pathLength: 100,
  };

  return (
    <Meter.Root
      aria-label={label}
      aria-valuetext={`${value}${unit}`}
      value={value}
      min={min}
      max={max}
      className="p:r w:48 h:48 c:text us:none"
    >
      <svg aria-hidden viewBox="0 0 100 100" className="w:100% h:100%">
        <circle
          {...arc}
          transform="rotate(135 50 50)"
          strokeDasharray={`${ARC} 100`}
          className="s:accent/20"
        />
        {/* a round end would leave a dot at zero */}
        <circle
          {...arc}
          transform="rotate(135 50 50)"
          strokeDasharray={`${ARC * share} 100`}
          strokeOpacity={share ? 1 : 0}
          className="s:accent tp:a tdu:200 ttf:eo @prm:tp:none"
        />
      </svg>
      <div aria-hidden className="p:a i:0 d:f fd:c ai:c jc:c">
        <span className="fs:4xl fw:600 lh:1 ls:2">
          {value}
          <span className="fs:lg c:text-dim fw:500">{unit}</span>
        </span>
        <span className="mt:2 fs:xs c:text-dim">{label}</span>
      </div>
    </Meter.Root>
  );
}
