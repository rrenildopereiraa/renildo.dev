import { type ComponentType, lazy } from "react";

/** Every preview, by its folder's name. Each one's script loads the first time it renders. */
export const PREVIEWS = {
  avatar: lazy(() => import("./avatar/preview.tsx")),
  "avatar-stack": lazy(() => import("./avatar-stack/preview.tsx")),
  "code-block": lazy(() => import("./code-block/preview.tsx")),
  flowchart: lazy(() => import("./flowchart/preview.tsx")),
  "qr-code": lazy(() => import("./qr-code/preview.tsx")),
  "activity-heatmap": lazy(() => import("./activity-heatmap/preview.tsx")),
  "bar-chart": lazy(() => import("./bar-chart/preview.tsx")),
  "donut-chart": lazy(() => import("./donut-chart/preview.tsx")),
  gauge: lazy(() => import("./gauge/preview.tsx")),
  "line-chart": lazy(() => import("./line-chart/preview.tsx")),
  sparkline: lazy(() => import("./sparkline/preview.tsx")),
  message: lazy(() => import("./message/preview.tsx")),
  "streaming-text": lazy(() => import("./streaming-text/preview.tsx")),
  "kanban-board": lazy(() => import("./kanban-board/preview.tsx")),
  "sortable-list": lazy(() => import("./sortable-list/preview.tsx")),
  onboarding: lazy(() => import("./onboarding/preview.tsx")),
} satisfies Record<string, ComponentType>;

export type PreviewName = keyof typeof PREVIEWS;
