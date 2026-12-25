import { Demo, type Move } from "../demo.tsx";
import { BarChart } from "./stylecent.tsx";

const SCRIPT: Move[] = [0, 1, 2, 3, 4, 5, 6].map((at) => ({
  to: "button",
  at,
  y: 0.6,
  time: 500,
  wait: 600,
}));

export default function Preview() {
  return (
    <Demo script={SCRIPT} hint="Slide across">
      <div className="w:min(24rem,calc(100vw-4.75rem))">
        <BarChart
          label="Visits this week"
          bars={[
            { label: "Mon", value: 312 },
            { label: "Tue", value: 428 },
            { label: "Wed", value: 389 },
            { label: "Thu", value: 465 },
            { label: "Fri", value: 354 },
            { label: "Sat", value: 187 },
            { label: "Sun", value: 156 },
          ]}
        />
      </div>
    </Demo>
  );
}
