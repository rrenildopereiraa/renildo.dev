import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandX,
  IconGeometry,
  IconMail,
  IconPencil,
  IconPhoneCall,
  IconRoute,
} from "@tabler/icons-react";
import { CvButton } from "@/components/cv-button.tsx";
import { ExperienceList } from "@/components/experience-list.tsx";
import { JsonLd } from "@/components/json-ld.tsx";
import { Layout, SectionHeading } from "@/components/layout.tsx";
import { PostList } from "@/components/post-list.tsx";
import { ProjectList } from "@/components/project-list.tsx";
import { DISPLAY_STYLE } from "@/lib/fonts.ts";
import { LINK_ACCENT } from "@/lib/links.ts";
import { homeSchema } from "@/lib/schema.ts";
import { site } from "@/site.config.ts";

const SOCIAL_ICON: Record<string, typeof IconBrandGithub> = {
  GitHub: IconBrandGithub,
  LinkedIn: IconBrandLinkedin,
  Twitter: IconBrandX,
  Email: IconMail,
};

function SocialLink({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: typeof IconBrandGithub;
  label: string;
}) {
  return (
    <a href={href} className={`d:ib lh:1 ${LINK_ACCENT}`} style={{ paddingBottom: "0.1em" }}>
      <Icon
        size={17}
        stroke={2}
        color="currentColor"
        aria-hidden="true"
        className="d:ib"
        style={{ width: "1.05em", height: "1.05em", verticalAlign: "-0.2em" }}
      />{" "}
      {label}
    </a>
  );
}

export default function Home() {
  return (
    <Layout>
      <JsonLd data={homeSchema()} />

      <header id="top" className="pt:12 smt:8 @sm:pt:22">
        <h1 className="m:0 fs:4xl lh:1 tw:b c:text @sm:fs:5xl" style={DISPLAY_STYLE}>
          {site.hero}
        </h1>
        <p className="mt:4 max-w:140 fs:md lh:4 tw:p c:text-dim @sm:mt:6 @sm:fs:lg @sm:lh:5">
          I'm all about the look and the functionality, so I usually build everything, from the
          framework to the apps.
        </p>
      </header>

      <section id="experience" className="pt:12 smt:8 @sm:pt:18">
        <SectionHeading
          title="Experience"
          icon={IconRoute}
          index={1}
          description="Where I've worked, and what I learned there."
          action={<CvButton />}
        />
        <ExperienceList />
      </section>

      <section id="projects" className="pt:18 smt:8">
        <SectionHeading
          title="Projects"
          icon={IconGeometry}
          index={2}
          description="Where I've been spending my time."
        />
        <ProjectList />
      </section>

      <section id="blog" className="pt:18 smt:8">
        <SectionHeading
          title="Blog"
          icon={IconPencil}
          index={3}
          description="What I've been writing."
        />
        <PostList />
      </section>

      <section id="contact" className="pt:18 smt:8">
        <SectionHeading
          title="Reach out"
          icon={IconPhoneCall}
          index={4}
          description="Let's talk! I'm open to collaborations and happy to answer questions."
        />
        <div className="max-w:150 fs:md lh:5 tw:p c:text-dim">
          <p className="mt:0 mb:4">You can reach me out via:</p>
          <div className="d:f fw:w g:4">
            {site.socials.map((social) => {
              const Icon = SOCIAL_ICON[social.label];
              if (!Icon) return null;

              return (
                <SocialLink
                  key={social.label}
                  href={social.href}
                  icon={Icon}
                  label={social.label}
                />
              );
            })}
          </div>
        </div>
      </section>
    </Layout>
  );
}
