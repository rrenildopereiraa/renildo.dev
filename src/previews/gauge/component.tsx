import { Meter } from "@base-ui/react/meter";

type GaugeProps = { value: number; label: string; min?: number; max?: number; unit?: string };

// the ticks cover two thirds of the circle, in degrees
const ARC = 240;
const TICKS = 49;

/** <Gauge label="Storage used" value={72} unit="%" /> */
export function Gauge({ value, label, min = 0, max = 100, unit = "" }: GaugeProps) {
  const share = Math.min(1, Math.max(0, (value - min) / (max - min)));
  const lit = Math.round(share * TICKS);

  return (
    <Meter.Root
      aria-label={label}
      aria-valuetext={`${value}${unit}`}
      value={value}
      min={min}
      max={max}
      className="p:r w:100% p:4 @sm:p:5 br:xl bw:1 bs:s bc:border bg:surface bs-o:raised c:text us:none"
    >
      {/* the bottom of the circle is empty, so the box ends before it */}
      <svg aria-hidden viewBox="0 0 100 78" className="d:b w:100% max-w:80 mx:auto">
        {Array.from({ length: TICKS }, (_, index) => (
          <line
            key={index}
            x1={50}
            y1={3}
            x2={50}
            y2={13}
            strokeWidth={1.6}
            strokeLinecap="round"
            transform={`rotate(${(index / (TICKS - 1) - 0.5) * ARC} 50 50)`}
            className={`tp:c tdu:200 @prm:tp:none ${index < lit ? "s:accent" : "s:text/15"}`}
          />
        ))}
      </svg>
      <div aria-hidden className="p:a i:0 d:f fd:c ai:c jc:c pt:6">
        <span className="fs:5xl @sm:fs:6xl fw:500 lh:1 fvn:tn">
          {/* only the digits that change come into focus */}
          {Array.from(String(value)).map((digit, index) => (
            <span
              key={`${index} ${digit}`}
              className="d:ib tp:a tdu:200 ttf:out-quart @st:o:40 @st:s:95 @st:f-b:xs @prm:tp:none"
            >
              {digit}
            </span>
          ))}
          <span className="fs:xxl c:text-dim">{unit}</span>
        </span>
        <span className="mt:2 fs:sm c:text-dim">{label}</span>
      </div>
    </Meter.Root>
  );
}
