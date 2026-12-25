import { useState } from "react";
import { KanbanBoard } from "./stylecent.tsx";

export default function Preview() {
  const [columns, setColumns] = useState([
    {
      title: "To do",
      cards: [
        { id: "photos", title: "Pick the photos" },
        { id: "invites", title: "Send the invites" },
      ],
    },
    {
      title: "Doing",
      cards: [
        { id: "menu", title: "Plan the menu" },
        { id: "music", title: "Make a playlist" },
      ],
    },
    { title: "Done", cards: [{ id: "place", title: "Book the place" }] },
  ]);

  return (
    <div className="w:min(34rem,calc(100vw-4.75rem))">
      <KanbanBoard columns={columns} onChange={setColumns} />
    </div>
  );
}
