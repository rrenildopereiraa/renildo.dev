"use client";

import {
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

type Size = "small" | "wide" | "tall" | "large";

export type Tile = { id: string; size: Size } & (
  | { kind: "title"; text: string }
  | { kind: "link"; title: string; href: string; icon?: ReactNode }
  | { kind: "media"; src: string; alt: string }
  | { kind: "text"; text: string }
  | { kind: "map"; place: string }
);

const SIZES: Record<Size, { label: string; area: string; icon: string }> = {
  small: { label: "Small", area: "span 1 / span 1", icon: "w:2 h:2" },
  wide: { label: "Wide", area: "span 1 / span 2", icon: "w:4 h:2" },
  tall: { label: "Tall", area: "span 2 / span 1", icon: "w:2 h:4" },
  large: { label: "Large", area: "span 2 / span 2", icon: "w:4 h:4" },
};

const KEYS: Record<string, number> = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 };

const VIDEO = /\.(mp4|webm|mov)$/;

// how far a pointer goes before a press becomes a drag, in pixels
const DRAG = 6;

const nameOf = (tile: Tile) => {
  if (tile.kind === "link") return tile.title;
  if (tile.kind === "media") return tile.alt;
  return tile.kind === "map" ? tile.place : tile.text;
};

/** A drawn map. Put your map provider's image or embed here for a real one. */
const MAP = (
  <svg
    aria-hidden
    viewBox="0 0 200 200"
    preserveAspectRatio="xMidYMid slice"
    fill="none"
    className="d:b w:100% h:100% bg:surface-2"
  >
    <path d="M-60 168C0 150 40 176 96 158S200 120 270 138V210H-60Z" className="f:accent/25" />
    <path d="M118 22h46l10 44-50 10Z" className="f:green-6/25" />
    <g className="s:surface" strokeWidth={7}>
      <path d="M-60 60 270 18M-60 118 270 84M20-10 44 160M88-10l18 160M178-10l14 140" />
    </g>
    <g className="s:surface" strokeWidth={3}>
      <path d="M-60 90 270 52M-20-10 6 164M54-10l22 164M-60 32 90 10M140 72l8 66" />
    </g>
  </svg>
);

function Content({ tile }: { tile: Tile }) {
  switch (tile.kind) {
    case "title":
      return <h3 className="d:f ai:c h:100% p:4 fs:xxl fw:600 lh:2">{tile.text}</h3>;
    case "link":
      return (
        <div className="d:f fd:c jc:sb h:100% p:4">
          <div className="d:f jc:sb">
            <span className="d:f ai:c jc:c w:10 h:10 br:lg bg:accent c:on-accent fw:600">
              {tile.icon ?? tile.title[0]}
            </span>
            <a
              href={tile.href}
              target="_blank"
              rel="noreferrer"
              draggable={false}
              aria-label={`Open ${tile.title}`}
              className="d:f ai:c jc:c w:8 h:8 br:9999 c:text-dim h:bg:surface-2 h:c:text tp:c tdu:150 fv:os:s fv:ow:2 fv:oc:accent"
            >
              <svg
                aria-hidden
                width={16}
                height={16}
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
              </svg>
            </a>
          </div>
          <div className="min-w:0">
            <p className="fs:sm fw:500">{tile.title}</p>
            <p className="o:h to:e ws:nw fs:xs c:text-dim">{new URL(tile.href).hostname}</p>
          </div>
        </div>
      );
    case "media":
      return VIDEO.test(tile.src) ? (
        <video
          src={tile.src}
          aria-label={tile.alt}
          autoPlay
          muted
          loop
          playsInline
          className="d:b w:100% h:100% of:c"
        />
      ) : (
        <img src={tile.src} alt={tile.alt} draggable={false} className="d:b w:100% h:100% of:c" />
      );
    case "text":
      return <p className="h:100% p:4 fs:sm lh:4 bg:accent c:on-accent">{tile.text}</p>;
    case "map":
      return (
        <div className="p:r h:100%">
          {MAP}
          <span
            aria-hidden
            className="p:a t:50% l:50% w:4 h:4 m:-2 br:9999 bw:3 bs:s bc:white bg:accent bs-o:raised"
          />
          <span className="p:a t:3 l:3 px:2 py:1 br:md bg:surface fs:xs fw:500 bs-o:raised">
            {tile.place}
          </span>
        </div>
      );
  }
}

type Box = { x: number; y: number; w: number; h: number };
type Drag = { id: string; x: number; y: number };

const boxOf = (node: HTMLElement): Box => ({
  x: node.offsetLeft,
  y: node.offsetTop,
  w: node.offsetWidth,
  h: node.offsetHeight,
});

type BentoGridProps = { label: string; tiles: Tile[]; onChange: (tiles: Tile[]) => void };

/**
 * Drag a tile to move it, or use the arrow keys. Its toolbar changes its size.
 * <BentoGrid label="My page" tiles={tiles} onChange={setTiles} />
 */
export function BentoGrid({ label, tiles, onChange }: BentoGridProps) {
  const grid = useRef<HTMLDivElement>(null);
  const boxes = useRef(new Map<string, Box>());
  const press = useRef<{ id: string; x: number; y: number; left: number; top: number }>(null);
  // the last tile it traded places with, so the two do not trade back and forth
  const over = useRef<string>(null);

  const [picked, setPicked] = useState<string | null>(null);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [status, setStatus] = useState("");

  // the held tile stays under the pointer, and the others glide to their new places
  useLayoutEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    for (const node of grid.current?.querySelectorAll<HTMLElement>("[data-id]") ?? []) {
      const id = node.dataset.id ?? "";
      const now = boxOf(node);
      const old = boxes.current.get(id) ?? now;
      const [dx = 0, dy = 0] = getComputedStyle(node).translate.split(" ").map(parseFloat);
      boxes.current.set(id, now);

      if (drag?.id === id) {
        for (const animation of node.getAnimations()) animation.cancel();
        node.style.translate = `${drag.x - now.x}px ${drag.y - now.y}px`;
        continue;
      }
      const held = node.style.translate !== "";
      node.style.translate = "";
      const moved = held || old.x !== now.x || old.y !== now.y;
      const resized = old.w !== now.w || old.h !== now.h;
      if (still || (!moved && !resized)) continue;

      const from = { x: old.x + (dx || 0) - now.x, y: old.y + (dy || 0) - now.y };
      node.animate(
        [
          { translate: `${from.x}px ${from.y}px`, width: `${old.w}px`, height: `${old.h}px` },
          { translate: "0px 0px", width: `${now.w}px`, height: `${now.h}px` },
        ],
        { duration: 350, easing: "cubic-bezier(0.25, 1, 0.5, 1)" },
      );
    }
  }, [tiles, drag]);

  const move = (id: string, to: number) => {
    const next = tiles.filter((tile) => tile.id !== id);
    next.splice(to, 0, ...tiles.filter((tile) => tile.id === id));
    onChange(next);
  };

  const start = (event: PointerEvent<HTMLElement>, id: string) => {
    setPicked(id);
    if (event.button > 0 || (event.target as Element).closest("a, button")) return;
    // a finger scrolls the page until the tile is picked
    if (event.pointerType === "touch" && picked !== id) return;
    const { offsetLeft: left, offsetTop: top } = event.currentTarget;
    event.currentTarget.setPointerCapture(event.pointerId);
    press.current = { id, x: event.clientX, y: event.clientY, left, top };
    over.current = null;
  };

  const follow = (event: PointerEvent<HTMLElement>) => {
    const from = press.current;
    if (!from || !grid.current) return;
    const dx = event.clientX - from.x;
    const dy = event.clientY - from.y;
    if (!drag && Math.hypot(dx, dy) < DRAG) return;
    setDrag({ id: from.id, x: from.left + dx, y: from.top + dy });

    const { left, top } = grid.current.getBoundingClientRect();
    const x = event.clientX - left;
    const y = event.clientY - top;
    const under = [...boxes.current].find(
      ([id, box]) =>
        id !== from.id && x > box.x && x < box.x + box.w && y > box.y && y < box.y + box.h,
    )?.[0];
    if (under && under !== over.current) {
      move(
        from.id,
        tiles.findIndex((tile) => tile.id === under),
      );
    }
    over.current = under ?? null;
  };

  const drop = () => {
    press.current = null;
    setDrag(null);
  };

  const nudge = (event: KeyboardEvent, index: number) => {
    const step = KEYS[event.key];
    if (!step || event.target !== event.currentTarget) return;
    event.preventDefault();
    const to = Math.min(tiles.length - 1, Math.max(0, index + step));
    move(tiles[index].id, to);
    setStatus(`${nameOf(tiles[index])}, ${to + 1} of ${tiles.length}`);
  };

  return (
    <div role="group" aria-label={label} className="w:100% c:text us:none">
      <div
        ref={grid}
        className="p:r d:g gaf:rd g:3"
        style={{
          gridTemplateColumns: "repeat(auto-fill, minmax(7.5rem, 1fr))",
          gridAutoRows: "8.25rem",
        }}
      >
        {tiles.map((tile, index) => (
          <div
            key={tile.id}
            data-id={tile.id}
            role="group"
            aria-label={`${nameOf(tile)}. Use the arrow keys to move it.`}
            tabIndex={0}
            onPointerEnter={(event) => event.pointerType === "mouse" && setPicked(tile.id)}
            onPointerLeave={(event) =>
              event.pointerType === "mouse" && !press.current && setPicked(null)
            }
            onPointerDown={(event) => start(event, tile.id)}
            onPointerMove={follow}
            onPointerUp={drop}
            onPointerCancel={drop}
            onFocus={() => setPicked(tile.id)}
            onBlur={(event) =>
              !event.currentTarget.contains(event.relatedTarget) && setPicked(null)
            }
            onKeyDown={(event) => nudge(event, index)}
            className={`p:r min-w:0 br:xl c:g a:c:gr fv:os:s fv:ow:2 fv:oo:2 fv:oc:accent ${picked === tile.id ? "zi:10 ta:none" : ""} ${drag?.id === tile.id ? "zi:20" : ""}`}
            style={{ gridArea: SIZES[tile.size].area }}
          >
            <div
              className={`h:100% o:h br:xl tp:a tdu:200 ttf:out-quart @prm:tp:none ${tile.kind === "title" ? "" : "bw:1 bs:s bc:border bg:surface"} ${drag?.id === tile.id ? "s:105 bs-o:lg" : tile.kind === "title" ? "" : "bs-o:raised"}`}
            >
              <Content tile={tile} />
            </div>
            <div
              className={`p:a b:-3 l:50% d:f g:1 p:1 ml:calc(-4.125rem) br:lg bg:text c:surface tp:a tdu:200 ttf:out-quart @prm:tp:none ${picked === tile.id && !drag ? "" : "v:h o:0 s:90 f-b:xs"}`}
            >
              {(Object.keys(SIZES) as Size[]).map((size) => (
                <button
                  key={size}
                  type="button"
                  aria-label={SIZES[size].label}
                  aria-pressed={tile.size === size}
                  onClick={() =>
                    onChange(tiles.map((other) => (other === tile ? { ...tile, size } : other)))
                  }
                  className={`d:f ai:c jc:c w:7 h:7 br:md c:surface tp:c tdu:150 fv:os:s fv:ow:2 fv:oc:accent ${tile.size === size ? "bg:surface/25" : "h:bg:surface/15"}`}
                >
                  <span className={`br:xs bw:2 bs:s bc:surface ${SIZES[size].icon}`} />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <span role="status" className="p:a w:px h:px o:h ws:nw o:0">
        {status}
      </span>
    </div>
  );
}
