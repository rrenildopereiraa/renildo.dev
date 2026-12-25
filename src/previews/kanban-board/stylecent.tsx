"use client";

import { Fragment, type KeyboardEvent, type PointerEvent, useRef, useState } from "react";

// Colors to add to stylecent.config.mjs, under `theme.colors`:
//   surface:    { light: "#ffffff", dark: "#1a1d2e" }
//   text:       { light: "#1b1e33", dark: "#e7e9f6" }
//   "text-dim": { light: "#6b7192", dark: "#949ac0" }
//   accent:     { light: "#5d68cc", dark: "#bec6f2" }

const CARD = "d:f ai:c min-h:10 pr:3 br:lg bw:1 bg:surface fs:xs fw:500 lh:2";
const MARK = "h:calc(2px) my:calc(-5px) br:9999 bg:accent";
const HANDLE =
  "d:f ai:c jc:c fs:0 w:9 h:10 br:lg c:g c:text-dim ta:none us:none h:c:text a:c:gr fv:os:s fv:ow:2 fv:oo:-2 fv:oc:accent";

type Card = { id: string; title: string };
type Column = { title: string; cards: Card[] };
type Place = { column: number; index: number };
type Drag = { card: Card; to: Place; x: number; y: number; dx: number; dy: number; width: number };

const without = (cards: Card[], card: Card) => cards.filter(({ id }) => id !== card.id);

const move = (columns: Column[], card: Card, to: Place) =>
  columns.map((column, index) => {
    const cards = without(column.cards, card);
    if (index === to.column) cards.splice(to.index, 0, card);
    return { ...column, cards };
  });

const DOTS = (
  <svg aria-hidden width={8} height={13} fill="currentColor">
    {[1.5, 6.5, 11.5].flatMap((y) =>
      [1.5, 6.5].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r={1.25} />),
    )}
  </svg>
);

type KanbanBoardProps = { columns: Column[]; onChange: (columns: Column[]) => void };

/** <KanbanBoard columns={[{ title: "To do", cards: [{ id: "1", title: "Logo" }] }]} onChange={setColumns} /> */
export function KanbanBoard({ columns, onChange }: KanbanBoardProps) {
  const root = useRef<HTMLDivElement>(null);
  const focus = useRef<string | null>(null);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [status, setStatus] = useState("");

  const start = (event: PointerEvent<HTMLElement>, card: Card, to: Place) => {
    const box = event.currentTarget.parentElement?.getBoundingClientRect();
    const board = root.current?.getBoundingClientRect();
    if (!box || !board || drag || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const dx = event.clientX - box.left;
    const dy = event.clientY - box.top;
    const x = box.left - board.left;
    const y = box.top - board.top;
    setDrag({ card, to, x, y, dx, dy, width: box.width });
  };

  /** The column under the pointer, and how many of its cards are above it. */
  const placeAt = (x: number, y: number, card: Card): Place | null => {
    const lists = [...(root.current?.querySelectorAll("[data-column]") ?? [])];
    const column = lists.findIndex((list) => {
      const box = list.getBoundingClientRect();
      return x >= box.left && x <= box.right && y >= box.top && y <= box.bottom;
    });
    if (column < 0) return null;
    const others = [...lists[column].querySelectorAll<HTMLElement>("[data-card]")].filter(
      (element) => element.dataset.card !== card.id,
    );
    const index = others.filter((element) => {
      const box = element.getBoundingClientRect();
      return y > box.top + box.height / 2;
    }).length;
    return { column, index };
  };

  const follow = (event: PointerEvent) => {
    const board = root.current?.getBoundingClientRect();
    if (!drag || !board) return;
    setDrag({
      ...drag,
      x: event.clientX - board.left - drag.dx,
      y: event.clientY - board.top - drag.dy,
      to: placeAt(event.clientX, event.clientY, drag.card) ?? drag.to,
    });
  };

  const drop = () => {
    if (!drag) return;
    onChange(move(columns, drag.card, drag.to));
    setDrag(null);
  };

  const nudge = (event: KeyboardEvent, card: Card, from: Place) => {
    const [across, down] =
      { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key] ??
      [];
    if (across === undefined || drag) return;
    event.preventDefault();
    const column = Math.min(columns.length - 1, Math.max(0, from.column + across));
    const last = without(columns[column].cards, card).length;
    const index = Math.min(last, Math.max(0, from.index + down));
    focus.current = card.id;
    onChange(move(columns, card, { column, index }));
    setStatus(`${card.title}, ${columns[column].title}, ${index + 1} of ${last + 1}`);
  };

  // a card that changes column is a new element, so give it the focus back
  const refocus = (id: string) => (element: HTMLButtonElement | null) => {
    if (!element || focus.current !== id) return;
    focus.current = null;
    element.focus();
  };

  return (
    <div ref={root} className="p:r w:100% ct:is c:text">
      <div className="d:g gtc:1 g:3 @c:xs:gtc:3">
        {columns.map((column, at) => {
          const others = drag ? without(column.cards, drag.card) : [];
          // the line goes before this card, or last when there is none
          const next = drag?.to.column === at ? others[drag.to.index]?.id : undefined;
          return (
            <section
              key={column.title}
              data-column
              aria-label={column.title}
              className="p:2 br:xl bg:accent/10"
            >
              <h3 className="d:f jc:sb px:2 pb:2 pt:1 fs:xs fw:600">
                {column.title}
                <span className="c:text-dim fw:500 fvn:tn">{column.cards.length}</span>
              </h3>
              <ul className="d:f fd:c g:2 min-h:10">
                {column.cards.map((card, index) => (
                  <Fragment key={card.id}>
                    {next === card.id && <li aria-hidden className={MARK} />}
                    <li
                      data-card={card.id}
                      className={`${CARD} ${drag?.card.id === card.id ? "bc:text/15 bs-o:sm o:40" : "bc:text/15 bs-o:sm"}`}
                    >
                      <button
                        ref={refocus(card.id)}
                        type="button"
                        aria-label={`Move ${card.title}. Use the arrow keys.`}
                        onPointerDown={(event) => start(event, card, { column: at, index })}
                        onPointerMove={follow}
                        onPointerUp={drop}
                        onPointerCancel={() => setDrag(null)}
                        onKeyDown={(event) => nudge(event, card, { column: at, index })}
                        className={HANDLE}
                      >
                        {DOTS}
                      </button>
                      {card.title}
                    </li>
                  </Fragment>
                ))}
                {drag?.to.column === at && !next && <li aria-hidden className={MARK} />}
              </ul>
            </section>
          );
        })}
      </div>
      {drag && (
        <div
          aria-hidden
          className={`${CARD} p:a zi:10 pe:none bs-o:lg bc:accent`}
          style={{ left: drag.x, top: drag.y, width: drag.width }}
        >
          <span className={HANDLE}>{DOTS}</span>
          {drag.card.title}
        </div>
      )}
      <span role="status" className="p:a w:px h:px o:h ws:nw o:0">
        {status}
      </span>
    </div>
  );
}
