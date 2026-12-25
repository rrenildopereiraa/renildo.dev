"use client";

import { useState } from "react";

// Colors to add to stylecent.config.mjs, under `theme.colors`:
//   surface:    { light: "#ffffff", dark: "#1a1d2e" }
//   text:       { light: "#1b1e33", dark: "#e7e9f6" }
//   "text-dim": { light: "#6b7192", dark: "#949ac0" }
//   accent:     { light: "#5d68cc", dark: "#bec6f2" }

type Node = { id: string; label: string; column: number; row: number; kind?: Kind };
type Edge = { from: string; to: string; label?: string };
type Kind = "step" | "choice" | "end";

const KINDS: Record<Kind, string> = {
  step: "br:lg bg:surface",
  choice: "br:lg bg:accent/15",
  end: "br:9999 bg:surface",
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
    <div className="p:r c:text" style={{ width, height }}>
      <svg aria-hidden width={width} height={height} className="p:a i:0 o:v">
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
              className={`tp:c tdu:200 @prm:tp:none ${line.active ? "s:accent" : "s:text-dim/50"}`}
            />
          ))}
      </svg>
      {routes.map(
        (line) =>
          line.label && (
            <span
              key={`${line.from}-${line.to}`}
              className="p:a px:1 bg:surface c:text-dim fs:xs lh:1 tr:-50%"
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
          className={`c:text p:a d:f ai:c jc:c px:3 bw:1 bs-o:sm fs:xs fw:500 ta:c lh:2 us:none tp:c tdu:200 @prm:tp:none fv:os:s fv:ow:2 fv:oo:2 fv:oc:accent ${KINDS[node.kind ?? "step"]} ${picked === node.id ? "bc:accent" : "bc:text/20"}`}
          style={{ left: left(node), top: top(node), width: WIDTH, height: HEIGHT }}
        >
          {node.label}
        </button>
      ))}
    </div>
  );
}
