import { identity } from "./identity.config.ts";
import type { Site } from "./src/lib/site.ts";

const email = "rrenildopereiraa@proton.me";

export const site: Site = {
  ...identity,
  title: identity.name,
  description:
    "I build the tools I wanted to use. Frameworks, editor extensions and small apps for people who build for the web.",

  hero: "Hey, I'm Renildo. It's so nice to meet you!",

  email,

  themeColor: {
    light: "#f8f9fe",
    dark: "#151724",
  },

  logo: {
    src: "/avatar.png",
    text: "renildo",
    height: 36,
  },

  socials: [
    { label: "GitHub", href: "https://github.com/rrenildopereiraa" },
    { label: "LinkedIn", href: identity.linkedin },
    { label: "Twitter", href: "https://x.com/rrenildoo" },
    { label: "Email", href: `mailto:${email}` },
  ],
};
