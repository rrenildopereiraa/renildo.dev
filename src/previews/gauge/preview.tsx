import { useTick } from "../demo.tsx";
import { Gauge } from "./component.tsx";

const VALUES = [72, 38, 91, 54, 83, 46];

// how many ticks it takes to get to the next value, and to the one after
const SWEEP = 14;
const ROUND = 40;

export default function Preview() {
  const tick = useTick(60);
  const round = Math.floor(tick / ROUND);
  const left = 1 - Math.min(1, (tick % ROUND) / SWEEP);

  const from = VALUES[round % VALUES.length];
  const to = VALUES[(round + 1) % VALUES.length];
  // fast at first, then slowing down into the value
  const value = Math.round(to + (from - to) * left ** 3);

  return <Gauge label="Storage used" value={value} unit="%" />;
}
