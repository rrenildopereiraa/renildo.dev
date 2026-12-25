import { useTick } from "../demo.tsx";
import { QRCode } from "./stylecent.tsx";

const SITE = "https://renildo.dev/";
const PAGES = ["blog", "cv.pdf"];

// each page is typed, held for a while and deleted again
const FRAMES = PAGES.flatMap((page) => {
  const typed = Array.from({ length: page.length + 1 }, (_, length) => page.slice(0, length));
  return [...typed, ...Array(8).fill(page), ...typed.toReversed()];
});

export default function Preview() {
  // starts on a whole page, for when nothing moves
  const path = FRAMES[(useTick(220) + PAGES[0].length) % FRAMES.length];

  return (
    <div className="d:g g:4 ji:c">
      <QRCode value={SITE + path} size={184} />
      <span className="d:f ai:c fs:sm fw:500">
        <span className="c:text-dim">renildo.dev/</span>
        <span className="min-w:12">
          {path}
          <span aria-hidden className="d:ib w:px h:4 ml:px bg:accent" />
        </span>
      </span>
    </div>
  );
}
