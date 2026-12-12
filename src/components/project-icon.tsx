"use client";

import { useState } from "react";
import type { Project } from "@/lib/projects.ts";

const BOX = {
  8: "w:8 h:8 p:1 br:lg",
  10: "w:10 h:10 p:2 br:lg",
} as const;

/** The project site's favicon on a raised plate, with the title's first letter as its fallback. */
export function ProjectIcon({ project, size = 10 }: { project: Project; size?: keyof typeof BOX }) {
  const [failed, setFailed] = useState(false);

  return (
    <span
      aria-hidden="true"
      className={`d:f ai:c jc:c fs:0 bw:1 bs:s bc:rim bg:raised bs-o:key ${BOX[size]}`}
    >
      {project.favicon && !failed ? (
        // biome-ignore lint/performance/noImgElement: a tiny remote favicon, nothing to optimise
        <img
          src={project.favicon}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="d:b w:100% h:100% of:c br:sm"
        />
      ) : (
        <span className="fw:600 fs:sm c:text">{project.title[0]}</span>
      )}
    </span>
  );
}
