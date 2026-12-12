import { site } from "@/site.config.ts";

const PERSON_ID = `${site.url}/#person`;
const SITE_ID = `${site.url}/#website`;

// `mailto:` isn't a profile, so it drops out of sameAs.
const profiles = site.socials
  .map((social) => social.href)
  .filter((href) => href.startsWith("http"));

function personNode() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: site.name,
    url: site.url,
    image: `${site.url}${site.logo.src}`,
    jobTitle: site.role,
    description: site.description,
    sameAs: profiles,
  };
}

function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": SITE_ID,
    url: site.url,
    name: site.title,
    description: site.description,
    inLanguage: "en",
    publisher: { "@id": PERSON_ID },
  };
}

export function homeSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [personNode(), websiteNode()],
  };
}
