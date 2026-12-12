import { IconCircleFilled } from "@tabler/icons-react";
import { cv } from "@/cv.config.ts";
import { MONO_STYLE } from "@/lib/fonts.ts";
import { LINK_ACCENT } from "@/lib/links.ts";

export function ExperienceList() {
  return (
    <div className="btw:1 bs:s bc:border">
      {cv.experience.map((job) => (
        <article key={`${job.company}-${job.jobTitle}`} className="py:4 bbw:1 bs:s bc:border">
          <div className="d:f ai:b jc:sb g:4 fw:w">
            <div className="min-w:0">
              <h3 className="m:0 fw:600 ls:2 fs:sm c:text">{job.jobTitle}</h3>
              <p className="m:0 mt:1 fs:sm lh:4 c:text-dim">
                {job.companyUrl ? (
                  <a href={job.companyUrl} target="_blank" rel="noreferrer" className={LINK_ACCENT}>
                    {job.company}
                  </a>
                ) : (
                  job.company
                )}
                <span className="c:text-dim">
                  {" "}
                  <IconCircleFilled
                    size={6}
                    aria-hidden="true"
                    className="d:ib"
                    style={{
                      verticalAlign: "0.15em",
                      marginInline: "0.35em 0.45em",
                    }}
                  />
                  {job.location}
                </span>
              </p>
            </div>
            <p className="m:0 fs:xs lh:4 c:text-dim ws:nw" style={MONO_STYLE}>
              {job.startDate} – {job.endDate}
            </p>
          </div>
          <p className="m:0 mt:2 max-w:140 fs:sm lh:4 tw:p c:text-dim">{job.description[0]}</p>
        </article>
      ))}
    </div>
  );
}
