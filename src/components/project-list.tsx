import Link from "next/link";
import { formatMonth } from "@/lib/date.ts";
import { MONO_STYLE } from "@/lib/fonts.ts";
import { LINK_ACCENT } from "@/lib/links.ts";
import { getProjects } from "@/lib/projects.ts";

/** Projects, newest first, each with its share image beside it, or above it on a phone. */
export async function ProjectList() {
  const projects = await getProjects();

  return (
    <div className="btw:1 bs:s bc:border">
      {projects.map((project) => (
        <article
          key={project.slug}
          className="d:f fd:c @sm:fd:r @sm:ai:c g:4 @sm:g:5 py:5 bbw:1 bs:s bc:border"
        >
          {project.ogImage ? (
            // biome-ignore lint/performance/noImgElement: served by the project's own site
            <img
              src={project.ogImage}
              alt={`${project.title}'s share image`}
              width={1200}
              height={630}
              loading="lazy"
              className="d:b fs:0 w:100% @sm:w:56 h:auto br:lg bw:1 bs:s bc:border bg:surface-2 bs-o:raised"
            />
          ) : null}
          <div className="f:1 min-w:0">
            <div className="d:f ai:b jc:sb g:4">
              <h3 className="m:0 fw:600 ls:2 fs:sm c:text">{project.title}</h3>
              <time
                dateTime={project.createdAt}
                className="fs:xs lh:4 c:text-dim ws:nw"
                style={MONO_STYLE}
              >
                {formatMonth(project.createdAt)}
              </time>
            </div>
            <p className="m:0 mt:1 fs:sm lh:4 tw:p c:text-dim">{project.description}</p>
            <div className="d:f fw:w cg:4 rg:1 mt:1 fs:sm lh:4">
              <a
                href={`https://${project.site}`}
                target="_blank"
                rel="noreferrer"
                className={LINK_ACCENT}
              >
                {project.site}
              </a>
              <Link href={`/project/${project.slug}`} className={LINK_ACCENT}>
                Brand guide
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
