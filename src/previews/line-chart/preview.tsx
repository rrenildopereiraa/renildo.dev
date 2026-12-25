import { Demo, type Move } from "../demo.tsx";
import { LineChart } from "./stylecent.tsx";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const SCRIPT: Move[] = [
  { to: "[role=group]", x: 0.03, y: 0.7, wait: 400 },
  { to: "[role=group]", x: 0.97, y: 0.7, time: 4000, wait: 700 },
  { to: "[role=group]", x: 0.45, y: 0.7, time: 2400, wait: 1200 },
];

export default function Preview() {
  return (
    <Demo script={SCRIPT} hint="Slide across">
      <div className="w:min(28rem,calc(100vw-4.75rem))">
        <LineChart
          label="Visits per month"
          points={MONTHS}
          series={[
            { label: "2026", values: [210, 260, 245, 320, 390, 370, 440, 520, 505, 610, 690, 740] },
            { label: "2025", values: [120, 135, 160, 150, 190, 230, 215, 260, 300, 290, 340, 360] },
          ]}
        />
      </div>
    </Demo>
  );
}
