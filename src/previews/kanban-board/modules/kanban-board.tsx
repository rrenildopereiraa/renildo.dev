"use client";

import { Fragment, type KeyboardEvent, type PointerEvent, useRef, useState } from "react";
import styles from "./kanban-board.module.css";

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
    <div ref={root} className={styles.root}>
      <div className={styles.columns}>
        {columns.map((column, at) => {
          const others = drag ? without(column.cards, drag.card) : [];
          // the line goes before this card, or last when there is none
          const next = drag?.to.column === at ? others[drag.to.index]?.id : undefined;
          return (
            <section
              key={column.title}
              data-column
              aria-label={column.title}
              className={styles.column}
            >
              <h3 className={styles.heading}>
                {column.title}
                <span className={styles.count}>{column.cards.length}</span>
              </h3>
              <ul className={styles.list}>
                {column.cards.map((card, index) => (
                  <Fragment key={card.id}>
                    {next === card.id && <li aria-hidden className={styles.mark} />}
                    <li
                      data-card={card.id}
                      className={`${styles.card} ${drag?.card.id === card.id ? styles.taken : styles.idle}`}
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
                        className={styles.handle}
                      >
                        {DOTS}
                      </button>
                      {card.title}
                    </li>
                  </Fragment>
                ))}
                {drag?.to.column === at && !next && <li aria-hidden className={styles.mark} />}
              </ul>
            </section>
          );
        })}
      </div>
      {drag && (
        <div
          aria-hidden
          className={`${styles.card} ${styles.ghost}`}
          style={{ left: drag.x, top: drag.y, width: drag.width }}
        >
          <span className={styles.handle}>{DOTS}</span>
          {drag.card.title}
        </div>
      )}
      <span role="status" className={styles.status}>
        {status}
      </span>
    </div>
  );
}
