import { useEffect, useState } from "react";
import { StreamingText } from "./stylecent.tsx";

const ANSWER =
  "The moon looks bigger near the horizon, but it isn't. Next to trees and buildings your eyes have something to compare it with, so your brain reads it as larger. Cover the ground with your hand and it shrinks right back.";

export default function Preview() {
  const [length, setLength] = useState(0);
  const streaming = length < ANSWER.length;

  // stands in for the chunks a server would send
  useEffect(() => {
    if (!streaming) return;
    const timer = setTimeout(() => setLength(length + 6), 60);
    return () => clearTimeout(timer);
  }, [length, streaming]);

  return (
    <div className="d:f fd:c ai:fs g:4 w:min(24rem,calc(100vw-4.75rem))">
      <div className="min-h:36">
        <StreamingText text={ANSWER.slice(0, length)} streaming={streaming} />
      </div>
      <button
        type="button"
        onClick={() => setLength(0)}
        className="h:9 px:4 br:lg bw:1 bc:border bg:surface fs:sm fw:500 h:bg:surface-2 fv:os:s fv:ow:2 fv:oo:2 fv:oc:accent"
      >
        Play again
      </button>
    </div>
  );
}
