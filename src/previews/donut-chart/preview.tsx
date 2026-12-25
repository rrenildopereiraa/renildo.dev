import { DonutChart } from "./stylecent.tsx";

export default function Preview() {
  return (
    <DonutChart
      label="Visits"
      parts={[
        { label: "Search", value: 1240 },
        { label: "Direct", value: 830 },
        { label: "Social", value: 460 },
        { label: "Other", value: 270 },
      ]}
    />
  );
}
