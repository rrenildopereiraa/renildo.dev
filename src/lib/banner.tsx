// biome-ignore-all lint/performance/noImgElement: Satori rasterises this tree, it never reaches a browser.

import { bannerRows, type BannerScale, type BannerSize } from "./banner-formats.ts";
import type { Project } from "./projects.ts";

/** The site's own tokens (`stylecent.config.mjs`), which Satori cannot read. */
function palette(scale: BannerScale) {
  const px = (n: number) => `${n * scale}px`;
  return {
    page: "#f8f9fe",
    tile: "#ffffff",
    rim: "#d9ddf2",
    well: "#eef0fb",
    ink: "#1b1e33",
    tileShadow: `0 ${px(1)} 0 rgba(27, 30, 51, 0.08), 0 ${px(6)} ${px(14)} ${px(-4)} rgba(27, 30, 51, 0.14)`,
    // a hard edge, not a blur: blurs on every empty well made the big sizes too slow to render
    wellEdge: "rgba(27, 30, 51, 0.05)",
  };
}

/**
 * A wall of app-icon tiles: every project's icon, newest first, then empty
 * wells to the edges of the canvas. `scale` multiplies every dimension.
 */
export function Banner({
  size,
  scale = 1,
  projects,
}: {
  size: BannerSize;
  scale?: BannerScale;
  projects: Project[];
}) {
  const color = palette(scale);
  const rows = bannerRows(size.height);
  const width = size.width * scale;
  const height = size.height * scale;

  // tile, gap and margin scale together, so every size reads the same: the
  // tile fits the rows, the columns round to the width, and the tile shrinks
  // until both fit with an even margin
  const span = (n: number) => n + 0.12 * (n - 1) + 0.6;
  const cols = Math.max(1, Math.round(((width / height) * span(rows) - 0.48) / 1.12));
  const tile = Math.floor(Math.min(height / span(rows), width / span(cols)));
  const gap = Math.round(tile * 0.12);
  const left = Math.round((width - cols * tile - (cols - 1) * gap) / 2);
  const top = Math.round((height - rows * tile - (rows - 1) * gap) / 2);
  const radius = Math.round(tile * 0.24);

  const slots = Array.from({ length: cols * rows }, (_, i) => i);

  return (
    <div
      style={{
        display: "flex",
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: color.page,
        fontFamily: "Geist",
      }}
    >
      {slots.map((i) => {
        const x = left + (i % cols) * (tile + gap);
        const y = top + Math.floor(i / cols) * (tile + gap);
        const project = projects[i];
        const base = {
          position: "absolute" as const,
          left: x,
          top: y,
          width: tile,
          height: tile,
          borderRadius: radius,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        };

        if (!project) {
          return (
            <div
              key={`well-${i}`}
              style={{
                ...base,
                backgroundColor: color.well,
                border: `${scale}px solid ${color.wellEdge}`,
              }}
            />
          );
        }

        const pad = Math.round(tile * 0.2);
        return (
          <div
            key={project.slug}
            style={{
              ...base,
              backgroundColor: color.tile,
              border: `${scale}px solid ${color.rim}`,
              boxShadow: color.tileShadow,
            }}
          >
            {project.favicon ? (
              <img
                src={project.favicon}
                width={tile - pad * 2}
                height={tile - pad * 2}
                alt=""
                style={{ objectFit: "contain" }}
              />
            ) : (
              <span style={{ fontSize: tile * 0.4, fontWeight: 600, color: color.ink }}>
                {project.title[0]}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
