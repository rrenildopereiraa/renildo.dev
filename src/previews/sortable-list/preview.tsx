import { useState } from "react";
import { Demo, type Move } from "../demo.tsx";
import { SortableList } from "./component.tsx";

const SCRIPT: Move[] = [
  { to: "li button", at: 0, drag: { y: 96 }, wait: 900 },
  { to: "li button", at: 3, drag: { y: -96 }, wait: 900 },
  { to: "li button", at: 1, drag: { y: 48 }, wait: 900 },
];

export default function Preview() {
  const [items, setItems] = useState([
    { id: "tent", label: "Put up the tent" },
    { id: "wood", label: "Find some wood" },
    { id: "fire", label: "Light the fire" },
    { id: "dinner", label: "Cook dinner" },
  ]);

  return (
    <Demo script={SCRIPT}>
      <SortableList label="Camping" items={items} onChange={setItems} />
    </Demo>
  );
}
