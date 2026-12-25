import { BarChart } from "./stylecent.tsx";

export default function Preview() {
  return (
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
  );
}
