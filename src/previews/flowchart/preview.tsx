import { Flowchart } from "./stylecent.tsx";

export default function Preview() {
  return (
    <Flowchart
      nodes={[
        { id: "push", label: "Push a change", column: 0.5, row: 0, kind: "end" },
        { id: "checks", label: "Checks pass?", column: 0.5, row: 1, kind: "choice" },
        { id: "review", label: "Ask for a review", column: 0, row: 2 },
        { id: "fix", label: "Read the logs", column: 1, row: 2 },
        { id: "merge", label: "Merge", column: 0, row: 3, kind: "end" },
      ]}
      edges={[
        { from: "push", to: "checks" },
        { from: "checks", to: "review", label: "Yes" },
        { from: "checks", to: "fix", label: "No" },
        { from: "review", to: "merge" },
      ]}
    />
  );
}
