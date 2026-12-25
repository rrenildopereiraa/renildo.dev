import { type ComponentType, lazy } from "react";

/** Every preview, by its folder's name. Each one's script loads the first time it renders. */
export const PREVIEWS = {
  "avatar-stack": lazy(() => import("./avatar-stack/preview.tsx")),
  button: lazy(() => import("./button/preview.tsx")),
  "activity-heatmap": lazy(() => import("./activity-heatmap/preview.tsx")),
  "bar-chart": lazy(() => import("./bar-chart/preview.tsx")),
  "donut-chart": lazy(() => import("./donut-chart/preview.tsx")),
  gauge: lazy(() => import("./gauge/preview.tsx")),
  "line-chart": lazy(() => import("./line-chart/preview.tsx")),
  sparkline: lazy(() => import("./sparkline/preview.tsx")),
  messages: lazy(() => import("./messages/preview.tsx")),
  "bento-grid": lazy(() => import("./bento-grid/preview.tsx")),
  onboarding: lazy(() => import("./onboarding/preview.tsx")),
} satisfies Record<string, ComponentType>;

export type PreviewName = keyof typeof PREVIEWS;

/** The previews that hold still, so they need no pause button. */
export const STILL: PreviewName[] = ["avatar-stack", "sparkline"];

/** The room around a preview, and the place of its pause button, where the usual ones do not fit. */
const CARD = { room: "pb:1", button: "t:2 r:2" };
export const PLACE: Partial<Record<PreviewName, { room: string; button: string }>> = {
  // cards as wide as the code below, with an empty corner of their own
  "activity-heatmap": CARD,
  "bar-chart": CARD,
  "donut-chart": CARD,
  gauge: CARD,
  "line-chart": CARD,
  sparkline: CARD,
  // the title is as wide as a phone, with room beside it
  "bento-grid": { room: "pb:4 @sm:pt:11", button: "t:1 r:1" },
  onboarding: { room: "px:1 pt:11 @sm:pt:5 pb:5", button: "t:1 r:1" },
};
