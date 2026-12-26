import { useState } from "react";
import { Demo, type Move } from "../demo.tsx";
import { BentoGrid, type Tile } from "./component.tsx";

// every step takes as many rows as the last one, so the page below never moves
const SCRIPT: Move[] = [
  { to: "[data-id=map]", y: 0.4, wait: 300 },
  { to: "[data-id=map] [aria-label=Wide]", press: true, wait: 1000 },
  { to: "[data-id=map] [aria-label=Small]", press: true, wait: 600 },
  { to: "[data-id=link]", y: 0.6, dragTo: "[data-id=text]", wait: 800 },
  { to: "[data-id=text]", y: 0.4, wait: 300 },
  { to: "[data-id=text] [aria-label=Tall]", press: true, wait: 1000 },
  { to: "[data-id=text] [aria-label=Small]", press: true, wait: 600 },
];

// made here: hills at dusk
const HILLS = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 90 400 310"><defs><linearGradient id="a" x2="0" y2="1"><stop stop-color="#5d68cc"/><stop offset=".6" stop-color="#f2b8c6"/><stop offset="1" stop-color="#fbe3c8"/></linearGradient></defs><path fill="url(#a)" d="M0 0h400v400H0z"/><circle cx="268" cy="206" r="34" fill="#fff4dc"/><path fill="#8f8fd6" d="M0 250c60-50 110-46 170-8s130 10 230-42v200H0z"/><path fill="#5a62b8" d="M0 300c90-40 150-20 220 6s120 0 180-26v120H0z"/><path fill="#2c3170" d="M0 352c80-36 170-20 240-2s110 4 160-14v64H0z"/></svg>',
)}`;

const TILES: Tile[] = [
  { id: "title", kind: "title", size: "wide", text: "My page" },
  { id: "link", kind: "link", size: "small", title: "Stylecent", href: "https://stylecentcss.com" },
  { id: "text", kind: "text", size: "small", text: "Drag me around, or change my size." },
  { id: "media", kind: "media", size: "wide", src: HILLS, alt: "Hills at dusk" },
  { id: "map", kind: "map", size: "small", place: "Lisboa" },
];

export default function Preview() {
  const [tiles, setTiles] = useState(TILES);

  return (
    <Demo script={SCRIPT}>
      <BentoGrid label="My page" tiles={tiles} onChange={setTiles} />
    </Demo>
  );
}
