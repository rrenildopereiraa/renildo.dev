import { Demo, type Move } from "../demo.tsx";
import { ActivityHeatmap } from "./stylecent.tsx";

const FIRST = Date.UTC(2026, 7, 2);

// made up, but the same on every visit: busy weeks, quiet weekends
const DAYS = Array.from({ length: 119 }, (_, index) => {
  const weekend = index % 7 === 0 || index % 7 === 6;
  const wave = 5 + 5 * Math.sin(index / 9) + ((index * 7919) % 5) - 2;
  return {
    date: new Date(FIRST + index * 86_400_000).toISOString().slice(0, 10),
    count: Math.max(0, Math.round(weekend ? wave / 4 : wave)),
  };
});

const SCRIPT: Move[] = [16, 40, 73, 87, 113].map((at) => ({
  to: "[data-index]",
  at,
  time: 1000,
  wait: 900,
}));

export default function Preview() {
  return (
    <Demo script={SCRIPT} hint="Slide over the days">
      <ActivityHeatmap days={DAYS} unit="commits" />
    </Demo>
  );
}
