import { useState } from "react";
import { SortableList } from "./stylecent.tsx";

export default function Preview() {
  const [items, setItems] = useState([
    { id: "tent", label: "Put up the tent" },
    { id: "wood", label: "Find some wood" },
    { id: "fire", label: "Light the fire" },
    { id: "dinner", label: "Cook dinner" },
  ]);

  return (
    <div className="w:72">
      <SortableList label="Camping" items={items} onChange={setItems} />
    </div>
  );
}
