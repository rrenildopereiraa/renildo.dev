import { type ComponentType, lazy } from "react";

/** Every preview, by its folder's name. Each one's script loads the first time it renders. */
export const PREVIEWS = {
  "avatar-stack": lazy(() => import("./avatar-stack/preview.tsx")),
} satisfies Record<string, ComponentType>;

export type PreviewName = keyof typeof PREVIEWS;
