"use client";

import { Button as Base } from "@base-ui/react/button";
import { type ComponentProps, useState } from "react";

// Colors to add to stylecent.config.mjs, under `theme.colors`:
//   surface: { light: "#ffffff", dark: "#1a1d2e" }
//   text:    { light: "#1b1e33", dark: "#e7e9f6" }
//   accent:  { light: "#5d68cc", dark: "#bec6f2" }

type Variant = "primary" | "plain" | "danger";
type Size = "sm" | "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  primary: "bg:indigo-7 bc:indigo-9 c:white",
  plain: `bg:surface bc:text/15 c:text btw:1 bxw:1`,
  danger: "bg:red-8 bc:red-10 c:white",
};

// down, the key loses its edge and sinks by as much, so nothing around it moves
const SIZES: Record<Size, { up: string; down: string }> = {
  sm: {
    up: "h:9 px:3 br:lg fs:xs bbw:3",
    down: "h:calc(2.25rem-2px) mt:calc(2px) px:3 br:lg fs:xs bbw:1",
  },
  md: {
    up: "h:11 px:5 br:xl fs:sm bbw:4",
    down: "h:calc(2.75rem-3px) mt:calc(3px) px:5 br:xl fs:sm bbw:1",
  },
  lg: {
    up: "h:14 px:7 br:xl fs:md bbw:4",
    down: "h:calc(3.5rem-3px) mt:calc(3px) px:7 br:xl fs:md bbw:1",
  },
};

type ButtonProps = Omit<ComponentProps<typeof Base>, "className"> & {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
};

/** <Button variant="primary" size="md" onClick={save}>Save</Button> */
export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  children,
  ...props
}: ButtonProps) {
  // tracked here because `:active` is late on a phone, and never comes from the keyboard's Enter
  const [pressed, setPressed] = useState(false);
  const down = pressed || loading;
  const release = () => setPressed(false);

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
      className={`d:if ai:c jc:c g:2 bi-lg:b fw:600 us:none ta:m tp:a tdu:100 ttf:eo @prm:tp:none d:o:60 fv:os:s fv:ow:2 fv:oo:3 fv:oc:accent ${VARIANTS[variant]} ${down ? SIZES[size].down : SIZES[size].up}`}
    >
      {loading && (
        <svg
          aria-hidden
          width={16}
          height={16}
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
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
      )}
      {children}
    </Base>
  );
}
