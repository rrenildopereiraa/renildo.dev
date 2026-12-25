import { IconPlus } from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import { Demo, type Move } from "../demo.tsx";
import { Button, type Status } from "./component.tsx";

const SCRIPT: Move[] = [
  { to: "button", at: 0, press: true, wait: 3400 },
  { to: "button", at: 0, press: true, wait: 3400 },
  { to: "button", at: 1, press: true, wait: 500 },
  { to: "button", at: 2, press: true, wait: 500 },
  { to: "button", at: 3, press: true, wait: 500 },
];

export default function Preview() {
  const [status, setStatus] = useState<Status>("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const sends = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  // every second one fails
  const send = () => {
    const result = sends.current++ % 2 ? "error" : "success";
    clearTimeout(timer.current);
    setStatus("loading");
    timer.current = setTimeout(() => {
      setStatus(result);
      timer.current = setTimeout(() => setStatus("idle"), 1600);
    }, 1200);
  };

  return (
    <Demo script={SCRIPT}>
      <div className="d:f g:2">
        <Button status={status} onClick={send}>
          Send
        </Button>
        <Button variant="secondary">Cancel</Button>
        <Button variant="danger">Delete</Button>
        <Button variant="secondary" iconOnly aria-label="Add">
          <IconPlus aria-hidden size={18} />
        </Button>
      </div>
    </Demo>
  );
}
