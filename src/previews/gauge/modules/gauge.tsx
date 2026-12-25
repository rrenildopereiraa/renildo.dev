import { Meter } from "@base-ui/react/meter";
import styles from "./gauge.module.css";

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
      className={styles.root}
    >
      <svg aria-hidden viewBox="0 0 100 100" className={styles.svg}>
        <circle
          {...arc}
          transform="rotate(135 50 50)"
          strokeDasharray={`${ARC} 100`}
          className={styles.track}
        />
        {/* a round end would leave a dot at zero */}
        <circle
          {...arc}
          transform="rotate(135 50 50)"
          strokeDasharray={`${ARC * share} 100`}
          strokeOpacity={share ? 1 : 0}
          className={styles.fill}
        />
      </svg>
      <div aria-hidden className={styles.center}>
        <span className={styles.value}>
          {value}
          <span className={styles.unit}>{unit}</span>
        </span>
        <span className={styles.label}>{label}</span>
      </div>
    </Meter.Root>
  );
}
