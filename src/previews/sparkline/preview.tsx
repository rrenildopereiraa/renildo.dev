import { useTick } from "../demo.tsx";
import { Sparkline } from "./stylecent.tsx";

const ROWS = [
  { label: "Visitors", low: 180, high: 420, speed: 1 },
  { label: "Orders", low: 12, high: 48, speed: 1.4 },
  { label: "Messages", low: 60, high: 160, speed: 0.7 },
];

/** A made-up number that wanders between 0 and 1, smooth over time. */
const wander = (time: number) =>
  0.5 + 0.28 * Math.sin(time) + 0.14 * Math.sin(time * 2.3 + 1) + 0.08 * Math.sin(time * 5.1);

export default function Preview() {
  const tick = useTick(60);

  return (
    <div className="d:g g:6 w:72">
      {ROWS.map(({ label, low, high, speed }, row) => {
        const at = (point: number) => wander(row * 4 + (point * 0.5 + tick / 14) * speed);
        const values = Array.from({ length: 16 }, (_, point) =>
          Math.round(low + (high - low) * at(point)),
        );
        // the number would be a blur at the speed of the line
        const now = Math.round(low + (high - low) * at(15 - (tick % 12) / 7));
        return (
          <div key={label} className="d:f ai:c g:4 fs:sm us:none">
            <span className="f:1 c:text-dim">{label}</span>
            <Sparkline label={label} values={values} />
            <span className="w:14 ta:r fw:600 fvn:tn">{now}</span>
          </div>
        );
      })}
    </div>
  );
}
