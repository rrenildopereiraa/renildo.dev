"use client";

import { Button as Base } from "@base-ui/react/button";
import { type ComponentProps, useState } from "react";
import styles from "./button.module.css";

type Variant = "primary" | "plain" | "danger";
type Size = "sm" | "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  primary: styles.primary,
  plain: `${styles.plain} ${styles.lined}`,
  danger: styles.danger,
};

// down, the key loses its edge and sinks by as much, so nothing around it moves
const SIZES: Record<Size, { up: string; down: string }> = {
  sm: { up: styles.smUp, down: styles.smDown },
  md: { up: styles.mdUp, down: styles.mdDown },
  lg: { up: styles.lgUp, down: styles.lgDown },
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
      className={`${styles.root} ${VARIANTS[variant]} ${down ? SIZES[size].down : SIZES[size].up}`}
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
