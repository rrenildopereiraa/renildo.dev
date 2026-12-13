import { Separator } from "@base-ui/react/separator";
import { MONO_STYLE } from "@/lib/fonts.ts";
import { site } from "@/site.config.ts";

export function SiteFooter() {
  return (
    <>
      <Separator className="d:b h:px mt:22 bg:border" />
      <footer className="d:f ai:fe g:5 pt:7">
        <div className="d:f fd:c g:1 fs:xs c:text-dim" style={MONO_STYLE}>
          <span className="d:f fw:w g:3">
            {site.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="td:none c:current h:c:accent tp:c tdu:150"
              >
                {social.label}
              </a>
            ))}
          </span>
          <span>
            © {new Date().getFullYear()} · renildo.dev · built with{" "}
            <a href="https://stylecentcss.com" className="td:none c:accent tp:c tdu:150">
              Stylecent
            </a>
          </span>
          <span>
            Swipe files for my posts on{" "}
            <a href="https://swipe.renildo.dev" className="td:none c:accent tp:c tdu:150">
              swipe.renildo.dev
            </a>
          </span>
        </div>
      </footer>
    </>
  );
}
