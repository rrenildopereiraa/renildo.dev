"use client";

import { useState } from "react";
import styles from "./flowchart.module.css";

type Node = { id: string; label: string; column: number; row: number; kind?: Kind };
type Edge = { from: string; to: string; label?: string };
type Kind = "step" | "choice" | "end";

const KINDS: Record<Kind, string> = {
  step: styles.step,
  choice: styles.choice,
  end: styles.end,
};

// the size of a node and the space around it, in pixels
const WIDTH = 132;
const HEIGHT = 44;
const GAP_X = 24;
const GAP_Y = 44;
const CORNER = 8;

const left = (node: Node) => node.column * (WIDTH + GAP_X);
const top = (node: Node) => node.row * (HEIGHT + GAP_Y);

/** Where an edge starts, turns and ends. */
function route(from: Node, to: Node) {
  const x1 = left(from) + WIDTH / 2;
  const y1 = top(from) + HEIGHT;
  const x2 = left(to) + WIDTH / 2;
  const y2 = top(to) - 2;
  const middle = y1 + GAP_Y / 2;
  const turn = Math.sign(x2 - x1) * CORNER;
  const path = turn
    ? `M${x1} ${y1}V${middle - CORNER}Q${x1} ${middle} ${x1 + turn} ${middle}H${x2 - turn}Q${x2} ${middle} ${x2} ${middle + CORNER}V${y2}`
    : `M${x1} ${y1}V${y2}`;

  return { path: `${path}m-4 -5l4 5l4 -5`, x: (x1 + x2) / 2, y: middle };
}

/**
 * <Flowchart
 *   nodes={[{ id: "a", label: "Start", column: 0, row: 0 }, { id: "b", label: "End", column: 0, row: 1 }]}
 *   edges={[{ from: "a", to: "b", label: "Go" }]}
 * />
 */
export function Flowchart({ nodes, edges }: { nodes: Node[]; edges: Edge[] }) {
  const [picked, setPicked] = useState<string | null>(null);

  const routes = edges.flatMap((edge) => {
    const from = nodes.find((node) => node.id === edge.from);
    const to = nodes.find((node) => node.id === edge.to);
    if (!from || !to) return [];
    return { ...edge, ...route(from, to), active: picked === edge.from || picked === edge.to };
  });

  const width = Math.max(...nodes.map(left)) + WIDTH;
  const height = Math.max(...nodes.map(top)) + HEIGHT;

  return (
    <div className={styles.root} style={{ width, height }}>
      <svg aria-hidden width={width} height={height} className={styles.lines}>
        {/* the picked lines go last, on top of the ones they cross */}
        {routes
          .toSorted((a, b) => Number(a.active) - Number(b.active))
          .map((line) => (
            <path
              key={`${line.from}-${line.to}`}
              d={line.path}
              fill="none"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`${styles.line} ${line.active ? styles.active : styles.quiet}`}
            />
          ))}
      </svg>
      {routes.map(
        (line) =>
          line.label && (
            <span
              key={`${line.from}-${line.to}`}
              className={styles.label}
              style={{ left: line.x, top: line.y }}
            >
              {line.label}
            </span>
          ),
      )}
      {nodes.map((node) => (
        <button
          key={node.id}
          type="button"
          aria-pressed={picked === node.id}
          onClick={() => setPicked(picked === node.id ? null : node.id)}
          className={`${styles.node} ${KINDS[node.kind ?? "step"]} ${picked === node.id ? styles.picked : styles.idle}`}
          style={{ left: left(node), top: top(node), width: WIDTH, height: HEIGHT }}
        >
          {node.label}
        </button>
      ))}
    </div>
  );
}
