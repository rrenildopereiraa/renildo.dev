import { useState } from "react";
import { Gauge } from "./stylecent.tsx";

export default function Preview() {
  const [value, setValue] = useState(72);

  return (
    <div className="d:g g:2 ji:c">
      <Gauge label="Storage used" value={value} unit="%" />
      <input
        type="range"
        aria-label="Storage used"
        value={value}
        onChange={(event) => setValue(Number(event.target.value))}
        className="w:40 h:8 ac:indigo-7"
      />
    </div>
  );
}
