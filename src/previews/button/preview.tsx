import { useEffect, useRef, useState } from "react";
import { Demo, type Move } from "../demo.tsx";
import { Button } from "./component.tsx";

const SCRIPT: Move[] = [
  { to: "button", at: 0, press: true, wait: 2000 },
  { to: "button", at: 1, press: true, wait: 500 },
  { to: "button", at: 2, press: true, wait: 500 },
];

export default function Preview() {
  const [sending, setSending] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const send = () => {
    setSending(true);
    timer.current = setTimeout(() => setSending(false), 1500);
  };

  return (
    <Demo script={SCRIPT}>
      <div className="d:g g:5 ji:c w:80 max-w:100% p:5 br:xl bw:1 bs:s bc:border bg:surface bs-o:raised">
        <div className="d:f g:2">
          <Button loading={sending} onClick={send}>
            Send
          </Button>
          <Button variant="secondary">Cancel</Button>
          <Button variant="danger">Delete</Button>
        </div>
        <div className="d:f ai:c g:2">
          <Button variant="secondary" size="sm">
            Small
          </Button>
          <Button variant="secondary">Medium</Button>
          <Button variant="secondary" size="lg">
            Large
          </Button>
        </div>
      </div>
    </Demo>
  );
}
