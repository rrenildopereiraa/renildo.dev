import { Demo, type Move } from "../demo.tsx";
import { DonutChart } from "./stylecent.tsx";

const SCRIPT: Move[] = [0, 1, 2, 3].map((at) => ({
  to: "button",
  at,
  x: 0.3,
  time: 500,
  wait: 900,
}));

export default function Preview() {
  return (
    <Demo script={SCRIPT} hint="Pick one">
      <DonutChart
        label="Visits"
        parts={[
          { label: "Search", value: 1240 },
          { label: "Direct", value: 830 },
          { label: "Social", value: 460 },
          { label: "Other", value: 270 },
        ]}
      />
    </Demo>
  );
}
