"use client";

import { Button as Base } from "@base-ui/react/button";
import { type ComponentProps, useState } from "react";

type Variant = "primary" | "secondary" | "danger";

const VARIANTS: Record<Variant, { look: string; up: string }> = {
  primary: { look: "bg:accent bc:black/15 c:on-accent", up: "bs-o:tactile" },
  secondary: { look: "bg:surface bc:border c:text", up: "bs-o:raised" },
  danger: { look: "bg:red-8 bc:black/15 c:white", up: "bs-o:tactile" },
};

// the label and the spinner trade places, one going out of focus as the other comes in
const SWAP = "tp:a tdu:200 ttf:out-quart @prm:tp:o";
const IN = "o:100 s:100 f-b:none";
const OUT = "o:0 s:50 f-b:xs";

type ButtonProps = Omit<ComponentProps<typeof Base>, "className"> & {
  variant?: Variant;
  /** A square around one icon. Name it with `aria-label`. */
  iconOnly?: boolean;
  loading?: boolean;
};

/** <Button variant="primary" onClick={save}>Save</Button> */
export function Button({
  variant = "primary",
  iconOnly = false,
  loading = false,
  children,
  ...props
}: ButtonProps) {
  // tracked here because `:active` is late on a phone, and never comes from the keyboard's Enter
  const [pressed, setPressed] = useState(false);
  const release = () => setPressed(false);
  const { look, up } = VARIANTS[variant];

  return (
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
      <span className={`d:f ai:c g:2 ${SWAP} ${loading ? OUT : IN}`}>{children}</span>
      <svg
        aria-hidden
        width={16}
        height={16}
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        className={`p:a ${SWAP} ${loading ? IN : OUT}`}
      >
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
      </svg>
    </Base>
  );
}
