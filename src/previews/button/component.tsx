"use client";

import { Button as Base } from "@base-ui/react/button";
import { type ComponentProps, type ReactNode, useEffect, useRef, useState } from "react";

type Variant = "primary" | "secondary" | "danger";
export type Status = "idle" | "loading" | "success" | "error";

const VARIANTS: Record<Variant, { look: string; up: string }> = {
  primary: { look: "bg:accent bc:black/15 c:on-accent", up: "bs-o:tactile" },
  secondary: { look: "bg:surface bc:border c:text", up: "bs-o:raised" },
  danger: { look: "bg:red-8 bc:black/15 c:white", up: "bs-o:tactile" },
};

// a result steps back from the variant's color, so the icon can speak in its own
const RESULTS = {
  success: { look: "bg:surface bc:border c:green-7", up: "bs-o:raised" },
  error: { look: "bg:surface bc:border c:red-6", up: "bs-o:raised" },
};

// what a screen reader hears
const NEWS: Record<Status, string> = {
  idle: "",
  loading: "Loading",
  success: "Done",
  error: "Failed",
};

// a damped spring: about three swings, each smaller than the last
const SHAKE = Array.from({ length: 31 }, (_, step) => {
  const t = step / 30;
  const x = 10 * Math.exp(-4.2 * t) * Math.sin(t * Math.PI * 5.5);
  return { transform: `translateX(${x.toFixed(2)}px)` };
});

// the label and the icons trade places, one going out of focus as the other comes in
const SWAP = "tp:a tdu:200 ttf:out-quart @prm:tp:o";
const IN = "o:100 s:100 f-b:none";
const OUT = "o:0 s:50 f-b:xs";

type ButtonProps = Omit<ComponentProps<typeof Base>, "className"> & {
  variant?: Variant;
  /** A square around one icon. Name it with `aria-label`. */
  iconOnly?: boolean;
  /** How the action is going. Set it back to "idle" to show the label again. */
  status?: Status;
};

/** <Button status={status} onClick={save}>Save</Button> */
export function Button({
  variant = "primary",
  iconOnly = false,
  status = "idle",
  children,
  ...props
}: ButtonProps) {
  // tracked here because `:active` is late on a phone, and never comes from the keyboard's Enter
  const [pressed, setPressed] = useState(false);
  const release = () => setPressed(false);
  const loading = status === "loading";
  const { look, up } =
    status === "success" || status === "error" ? RESULTS[status] : VARIANTS[variant];

  const box = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (status !== "error") return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    box.current?.animate(SHAKE, 460);
  }, [status]);

  return (
    <span ref={box} className="p:r d:if">
      <Base
        aria-busy={loading}
        {...props}
        disabled={props.disabled || loading}
        focusableWhenDisabled={loading}
        onPointerDown={() => setPressed(true)}
        onPointerUp={release}
        onPointerLeave={release}
        onPointerCancel={release}
        onKeyDown={(event) => setPressed(event.key === "Enter" || event.key === " ")}
        onKeyUp={release}
        onBlur={release}
        className={`p:r d:if ai:c jc:c h:9 br:lg bw:1 bs:s fs:sm fw:500 us:none ta:m tp:a tdu:150 ttf:eo @prm:tp:none fv:os:s fv:ow:2 fv:oo:2 fv:oc:accent ${look} ${iconOnly ? "w:9" : "px:4"} ${pressed || loading ? "tty:px bs-o:pressed" : up}`}
      >
        {/* the label keeps its room, so the button keeps its width */}
        <span className={`d:f ai:c g:2 ${SWAP} ${status === "idle" ? IN : OUT}`}>{children}</span>
        <Icon on={loading}>
          <path d="M8 2a6 6 0 1 0 6 6">
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 8 8"
              to="360 8 8"
              dur="0.8s"
              repeatCount="indefinite"
            />
          </path>
        </Icon>
        <Icon on={status === "success"}>
          <path d="m3 8.5 3.5 3.5L13 4.5" />
        </Icon>
        <Icon on={status === "error"}>
          <path d="m4 4 8 8M12 4l-8 8" />
        </Icon>
      </Base>
      <span role="status" className="p:a w:px h:px o:h ws:nw o:0">
        {NEWS[status]}
      </span>
    </span>
  );
}

function Icon({ on, children }: { on: boolean; children: ReactNode }) {
  return (
    <svg
      aria-hidden
      width={16}
      height={16}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`p:a ${SWAP} ${on ? IN : OUT}`}
    >
      {children}
    </svg>
  );
}
