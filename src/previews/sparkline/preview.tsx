import { Sparkline } from "./component.tsx";

const ROWS = [
  { label: "Visitors", values: [210, 240, 225, 260, 250, 290, 275, 310, 340, 325, 360, 402] },
  { label: "Orders", values: [31, 28, 34, 30, 26, 29, 24, 27, 33, 38, 35, 41] },
  { label: "Messages", values: [148, 140, 152, 131, 126, 134, 118, 122, 104, 110, 96, 88] },
];

export default function Preview() {
  return (
    <div className="w:100% px:4 @sm:px:5 br:xl bw:1 bs:s bc:border bg:surface bs-o:raised">
      {ROWS.map(({ label, values }) => (
        <div
          key={label}
          className="d:f ai:c g:4 h:16 fs:sm us:none btw:1 bs:s bc:text/10 fc:bc:transparent"
        >
          <span className="w:20 fs:0 c:text-dim">{label}</span>
          <Sparkline label={label} values={values} />
          <span className="w:8 fs:0 ta:r fw:500 fvn:tn">{values.at(-1)}</span>
        </div>
      ))}
    </div>
  );
}
