import { useState } from "react";
import { Demo, type Move } from "../demo.tsx";
import { SortableList } from "./stylecent.tsx";

const SCRIPT: Move[] = [
  { to: "li button", at: 0, drag: { y: 112 }, wait: 900 },
  { to: "li button", at: 3, drag: { y: -112 }, wait: 900 },
  { to: "li button", at: 1, drag: { y: 56 }, wait: 900 },
];

export default function Preview() {
  const [items, setItems] = useState([
    { id: "tent", label: "Put up the tent" },
    { id: "wood", label: "Find some wood" },
    { id: "fire", label: "Light the fire" },
    { id: "dinner", label: "Cook dinner" },
  ]);

  return (
    <Demo script={SCRIPT} hint="Drag me">
      <div className="w:72">
        <SortableList label="Camping" items={items} onChange={setItems} />
      </div>
    </Demo>
  );
}
