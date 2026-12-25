import { Sparkline } from "./stylecent.tsx";

const ROWS = [
  { label: "Visitors", value: "4,210", values: [12, 15, 13, 18, 17, 22, 21, 26, 25, 31] },
  { label: "Sign-ups", value: "318", values: [9, 12, 10, 11, 14, 12, 15, 13, 16, 15] },
  { label: "Load time", value: "0.8 s", values: [21, 20, 22, 18, 17, 17, 14, 15, 11, 9] },
];

export default function Preview() {
  return (
    <div className="d:g g:6 w:72">
      {ROWS.map(({ label, value, values }) => (
        <div key={label} className="d:f ai:c g:4 fs:sm">
          <span className="f:1 c:text-dim">{label}</span>
          <Sparkline label={label} values={values} />
          <span className="w:14 ta:r fw:600 fvn:tn">{value}</span>
        </div>
      ))}
    </div>
  );
}
