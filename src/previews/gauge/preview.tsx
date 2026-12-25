import { useTick } from "../demo.tsx";
import { Gauge } from "./stylecent.tsx";

export default function Preview() {
  const tick = useTick(60);
  // two waves out of step, so it never settles into a pattern
  const value = Math.round(62 + 22 * Math.sin(tick / 28) + 12 * Math.sin(tick / 17));

  return <Gauge label="Storage used" value={value} unit="%" />;
}
