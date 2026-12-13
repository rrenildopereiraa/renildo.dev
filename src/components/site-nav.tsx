import Image from "next/image";
import Link from "next/link";
import { LIFT } from "@/lib/colors.ts";
import { MONO_STYLE } from "@/lib/fonts.ts";
import { site } from "@/site.config.ts";
import { ThemeToggle } from "./theme-toggle.tsx";
import Button from "./ui/button.tsx";

/** `wide` links only fit next to the avatar from the `sm` breakpoint up. */
const HIDE_ON_PHONE = "d:none @sm:d:if";

const NAV = [
  { label: "Projects", href: "/project" },
  { label: "Swipe", href: "https://swipe.renildo.dev", external: true },
  { label: "Experience", href: "/#experience", wide: true },
  { label: "Reach out", href: "/#contact", wide: true },
];

const X_URL = site.socials.find((social) => social.label === "Twitter")?.href;

/**
 * The avatar on its own inset disc at the left, linking to X; the links and the
 * theme toggle in one pill at the right.
 */
export function SiteNav() {
  return (
    <header className="d:f ai:c jc:sb g:3 pt:7">
      <a
        href={X_URL ?? "/"}
        aria-label={`${site.name} on X`}
        className="d:f fs:0 p:1 br:9999 bw:1 bs:s bc:border bg:surface-2 fv:os:s fv:oo:2 fv:oc:accent"
        style={{ boxShadow: `inset 0 1px 2px ${LIFT}` }}
      >
        {site.logo.src ? (
          <Image
            src={site.logo.src}
            alt=""
            width={30}
            height={30}
            priority
            className="d:b br:9999 of:c"
          />
        ) : (
          <span className="px:2 fs:xs fw:600 c:text">{site.logo.text}</span>
        )}
      </a>

      <nav className="d:f ai:c g:1 p:1 br:9999 bw:1 bs:s bc:rim bg:raised bs-o:key">
        {NAV.map((item) => (
          <Button
            key={item.href}
            variant="ghost"
            size="sm"
            shape="pill"
            className={`${item.wide ? HIDE_ON_PHONE : ""} fw:400 c:hint h:c:label`}
            render={
              item.external ? (
                <a href={item.href} style={MONO_STYLE} />
              ) : (
                <Link href={item.href} style={MONO_STYLE} />
              )
            }
            nativeButton={false}
          >
            {item.label}
          </Button>
        ))}

        <ThemeToggle />
      </nav>
    </header>
  );
}
