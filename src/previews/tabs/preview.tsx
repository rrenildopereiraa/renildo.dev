import { Demo, type Move } from "../demo.tsx";
import { Tabs } from "./stylecent.tsx";

const PERIODS = [
  { label: "Day", steps: "8,214", when: "steps today" },
  { label: "Week", steps: "52,730", when: "steps this week" },
  { label: "Month", steps: "214,906", when: "steps this month" },
];

const SCRIPT: Move[] = [
  { to: "[role=tab]", at: 0, drag: { x: 160 }, wait: 900 },
  { to: "[role=tab]", at: 2, drag: { x: -160 }, wait: 900 },
];

export default function Preview() {
  return (
    <Demo script={SCRIPT} hint="Hold and slide">
      <div className="w:72">
        <Tabs
          label="Period"
          tabs={PERIODS.map(({ label, steps, when }) => ({
            label,
            content: (
              <div className="d:f fd:c ai:c py:8 tp:ot tdu:300 ttf:eo @st:o:0 @st:tty:2 @prm:tp:none">
                <span className="fs:5xl fw:600 lh:1 ls:2">{steps}</span>
                <span className="mt:3 fs:sm c:text-dim">{when}</span>
              </div>
            ),
          }))}
        />
      </div>
    </Demo>
  );
}
