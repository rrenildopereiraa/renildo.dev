import { IconPlus } from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import { Demo, type Move } from "../demo.tsx";
import { Button } from "./component.tsx";

const SCRIPT: Move[] = [
  { to: "button", at: 0, press: true, wait: 2000 },
  { to: "button", at: 1, press: true, wait: 500 },
  { to: "button", at: 2, press: true, wait: 500 },
  { to: "button", at: 3, press: true, wait: 500 },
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
      <div className="d:f g:2">
        <Button loading={sending} onClick={send}>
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
