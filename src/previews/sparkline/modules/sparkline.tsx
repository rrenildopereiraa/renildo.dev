import styles from "./sparkline.module.css";

/** <Sparkline label="Visitors this month" values={[4, 6, 5, 9]} /> */
export function Sparkline({ label, values }: { label: string; values: number[] }) {
  const low = Math.min(...values);
  const range = Math.max(...values) - low || 1;
  const height = (value: number) => ((value - low) / range) * 100;
  const line = values
    .map((value, index) => `${(index / (values.length - 1)) * 100},${100 - height(value)}`)
    .join(" ");
  const last = values[values.length - 1];

  return (
    <span role="img" aria-label={`${label}, from ${values[0]} to ${last}`} className={styles.root}>
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className={styles.svg}>
        <polygon points={`0,100 ${line} 100,100`} className={styles.area} />
        <polyline
          points={line}
          fill="none"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          className={styles.line}
        />
      </svg>
      <span className={styles.dot} style={{ bottom: `${height(last)}%` }} />
    </span>
  );
}
