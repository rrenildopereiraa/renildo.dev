import { IconCircleFilled } from "@tabler/icons-react";
import Link from "next/link";
import { formatDate } from "@/lib/date.ts";
import { MONO_STYLE } from "@/lib/fonts.ts";
import { LINK_ACCENT } from "@/lib/links.ts";
import { getProjects } from "@/lib/projects.ts";

/** Projects, newest first, laid out like the experience above them, each with its share image. */
export async function ProjectList() {
  const projects = await getProjects();

  return (
    <div className="btw:1 bs:s bc:border">
      {projects.map((project) => (
        <article key={project.slug} className="py:4 bbw:1 bs:s bc:border">
          <div className="d:f ai:b jc:sb g:4 fw:w">
            <div className="min-w:0">
              <h3 className="m:0 fw:600 ls:2 fs:sm c:text">{project.title}</h3>
              <p className="m:0 mt:1 fs:sm lh:4 c:text-dim">
                <a
                  href={`https://${project.site}`}
                  target="_blank"
                  rel="noreferrer"
                  className={LINK_ACCENT}
                >
                  {project.site}
                </a>{" "}
                <IconCircleFilled
                  size={6}
                  aria-hidden="true"
                  className="d:ib"
                  style={{ verticalAlign: "0.15em", marginInline: "0.35em 0.45em" }}
                />
                <Link href={`/project/${project.slug}`} className={LINK_ACCENT}>
                  Brand guide
                </Link>
              </p>
            </div>
            <time
              dateTime={project.createdAt}
              className="fs:xs lh:4 c:text-dim ws:nw"
              style={MONO_STYLE}
            >
              {formatDate(project.createdAt)}
            </time>
          </div>
          <p className="m:0 mt:2 max-w:140 fs:sm lh:4 tw:p c:text-dim">{project.description}</p>
          {project.ogImage ? (
            // biome-ignore lint/performance/noImgElement: served by the project's own site
            <img
              src={project.ogImage}
              alt={`${project.title}'s share image`}
              width={1200}
              height={630}
              loading="lazy"
              className="d:b w:100% h:auto mt:4 br:xl bw:1 bs:s bc:border bg:surface-2"
            />
          ) : null}
        </article>
      ))}
    </div>
  );
}
