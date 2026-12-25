import { useEffect, useRef, useState } from "react";
import { Demo, type Move } from "../demo.tsx";
import { Button } from "./stylecent.tsx";

const LABELS = { idle: "Send message", sending: "Sending", sent: "Sent" };

const SCRIPT: Move[] = [
  { to: "button", at: 0, press: true, wait: 2400 },
  { to: "button", at: 1, press: true, wait: 500 },
  { to: "button", at: 2, press: true, wait: 500 },
  { to: "button", at: 3, press: true, wait: 500 },
];

export default function Preview() {
  const [state, setState] = useState<keyof typeof LABELS>("idle");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const send = () => {
    setState("sending");
    timers.current = [
      setTimeout(() => setState("sent"), 1400),
      setTimeout(() => setState("idle"), 3000),
    ];
  };

  return (
    <Demo script={SCRIPT} hint="Press me">
      <div className="d:g g:8 ji:c w:72">
        <Button size="lg" loading={state === "sending"} onClick={send}>
          {LABELS[state]}
        </Button>
        <div className="d:f ai:c g:3">
          <Button variant="plain">Cancel</Button>
          <Button variant="danger">Delete</Button>
          <Button size="sm">Save</Button>
        </div>
      </div>
    </Demo>
  );
}
