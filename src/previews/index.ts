import { type ComponentType, lazy } from "react";

/** Every preview, by its folder's name. Each one's script loads the first time it renders. */
export const PREVIEWS = {
  avatars: lazy(() => import("./avatars/preview.tsx")),
  button: lazy(() => import("./button/preview.tsx")),
  tabs: lazy(() => import("./tabs/preview.tsx")),
  "code-block": lazy(() => import("./code-block/preview.tsx")),
  "qr-code": lazy(() => import("./qr-code/preview.tsx")),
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
