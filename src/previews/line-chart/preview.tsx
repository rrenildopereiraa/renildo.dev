import { LineChart } from "./stylecent.tsx";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function Preview() {
  return (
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
  );
}
