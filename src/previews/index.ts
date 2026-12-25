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
  "sortable-list": lazy(() => import("./sortable-list/preview.tsx")),
  onboarding: lazy(() => import("./onboarding/preview.tsx")),
} satisfies Record<string, ComponentType>;

export type PreviewName = keyof typeof PREVIEWS;

/** The previews as wide as a card, which reach under the pause button on a phone. */
export const CARDS: PreviewName[] = ["messages", "sortable-list", "onboarding"];

/** The previews that hold still, so they need no pause button. */
export const STILL: PreviewName[] = ["avatar-stack", "sparkline"];
