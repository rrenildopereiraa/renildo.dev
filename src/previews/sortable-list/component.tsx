"use client";

import { type KeyboardEvent, type PointerEvent, useState } from "react";

type Item = { id: string; label: string };
type Drag = { from: number; to: number; startY: number; y: number; dropped: boolean };

// a row and the gap after it, in pixels
const STEP = 48;
const SETTLE = 150;

const move = (items: Item[], from: number, to: number) => {
  const next = items.filter((_, index) => index !== from);
  next.splice(to, 0, items[from]);
  return next;
};

type SortableListProps = { label: string; items: Item[]; onChange: (items: Item[]) => void };

/** <SortableList label="Tasks" items={items} onChange={setItems} /> */
export function SortableList({ label, items, onChange }: SortableListProps) {
  const [drag, setDrag] = useState<Drag | null>(null);
  const [status, setStatus] = useState("");

  const clamp = (index: number) => Math.min(items.length - 1, Math.max(0, index));

  const start = (event: PointerEvent<HTMLElement>, index: number) => {
    if (event.button !== 0 || !event.isPrimary) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setDrag({ from: index, to: index, startY: event.clientY, y: 0, dropped: false });
  };

  const follow = (event: PointerEvent) => {
    if (!drag || drag.dropped) return;
    const y = event.clientY - drag.startY;
    setDrag({ ...drag, y, to: clamp(drag.from + Math.round(y / STEP)) });
  };

  // slide into the free slot first, then change the order
  const drop = () => {
    if (!drag || drag.dropped) return;
    setDrag({ ...drag, y: (drag.to - drag.from) * STEP, dropped: true });
    setTimeout(() => {
      setDrag(null);
      if (drag.to !== drag.from) onChange(move(items, drag.from, drag.to));
    }, SETTLE);
  };

  const nudge = (event: KeyboardEvent, index: number) => {
    const step = { ArrowUp: -1, ArrowDown: 1 }[event.key];
    if (!step || drag) return;
    event.preventDefault();
    const to = clamp(index + step);
    if (to === index) return;
    onChange(move(items, index, to));
    setStatus(`${items[index].label}, ${to + 1} of ${items.length}`);
  };

  const offset = (index: number) => {
    if (!drag) return 0;
    if (index === drag.from) return drag.y;
    if (index > drag.from && index <= drag.to) return -STEP;
    if (index < drag.from && index >= drag.to) return STEP;
    return 0;
  };

  return (
    <div className="w:80 max-w:100% p:5 br:xl bw:1 bs:s bc:border bg:surface bs-o:raised c:text us:none">
      <ul aria-label={label} className="d:f fd:c g:2">
        {items.map((item, index) => {
          const held = drag?.from === index;
          return (
            <li
              key={item.id}
              className={`p:r d:f ai:c h:10 pr:4 br:lg bw:1 bs:s bg:surface fs:sm ${held ? "zi:10 bs-o:md bc:accent" : "bc:border bs-o:raised"} ${drag && (!held || drag.dropped) ? "tp:a tdu:200 ttf:out-quart @prm:tp:none" : "tp:bs tdu:200 ttf:out-quart @prm:tp:none"}`}
              style={{ translate: `0 ${offset(index)}px` }}
            >
              <button
                type="button"
                aria-label={`Move ${item.label}. Use the up and down arrow keys.`}
                onPointerDown={(event) => start(event, index)}
                onPointerMove={follow}
                onPointerUp={drop}
                onPointerCancel={() => setDrag(null)}
                onKeyDown={(event) => nudge(event, index)}
                className="d:f ai:c jc:c w:10 h:100% br:lg c:g c:text-dim ta:none us:none h:c:text a:c:gr fv:os:s fv:ow:2 fv:oo:-2 fv:oc:accent"
              >
                <svg aria-hidden width={10} height={16} fill="currentColor">
                  {[2, 8, 14].flatMap((y) =>
                    [2, 8].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r={1.5} />),
                  )}
                </svg>
              </button>
              {item.label}
            </li>
          );
        })}
      </ul>
      <span role="status" className="p:a w:px h:px o:h ws:nw o:0">
        {status}
      </span>
    </div>
  );
}
