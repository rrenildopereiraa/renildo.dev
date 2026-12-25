// Colors to add to stylecent.config.mjs, under `theme.colors`:
//   accent: { light: "#5d68cc", dark: "#bec6f2" }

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
    <span
      role="img"
      aria-label={`${label}, from ${values[0]} to ${last}`}
      className="p:r d:ib w:24 h:8 us:none"
    >
      <svg
        aria-hidden
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="w:100% h:100% o:v"
      >
        <polygon points={`0,100 ${line} 100,100`} className="f:accent/10" />
        <polyline
          points={line}
          fill="none"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          className="s:accent"
        />
      </svg>
      <span
        className="p:a r:-1 w:2 h:2 mb:-1 br:9999 bg:accent"
        style={{ bottom: `${height(last)}%` }}
      />
    </span>
  );
}
