import type { ComponentType, ReactNode } from "react";
import { LIFT } from "@/lib/colors.ts";
import { MONO_STYLE } from "@/lib/fonts.ts";
import { Backdrop } from "./backdrop.tsx";
import { BannerHotkey } from "./banner-hotkey.tsx";
import { SiteFooter } from "./site-footer.tsx";
import { SiteNav } from "./site-nav.tsx";
import { WavyRule, WavySprite } from "./wavy-rule.tsx";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="p:r min-h:dvh bg:page c:text s::bg:accent/25">
      <WavySprite />
      <Backdrop />
      <BannerHotkey />

      <div className="p:r zi:10 max-w:160 mx:auto px:6 pb:24">
        <SiteNav />
        {children}
        <SiteFooter />
      </div>
    </div>
  );
}

export function SectionHeading({
  title,
  icon: Icon,
  index,
  description,
  action,
}: {
  title: string;
  icon?: ComponentType<{
    width?: number;
    height?: number;
    strokeWidth?: number;
    className?: string;
    "aria-hidden"?: boolean;
  }>;
  index?: number;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb:5">
      <div className="d:f ai:c g:3">
        {Icon && (
          // The same plate as the nav pill, so the mark lifts off the backdrop.
          <span
            aria-hidden="true"
            className="d:f ai:c jc:c fs:0 w:8 h:8 br:9999 bw:1 bs:s bc:border bg:surface c:accent"
            style={{ boxShadow: `0 1px 2px ${LIFT}` }}
          >
            <Icon
              width={16}
              height={16}
              strokeWidth={1.8}
              className="d:b fs:0"
              aria-hidden={true}
            />
          </span>
        )}
        <h2 className="m:0 fw:600 ls:2 fs:sm c:text">{title}</h2>
        <WavyRule className="f:1" />
        {index !== undefined && (
          <span className="fs:xs c:text-dim" style={MONO_STYLE}>
            {String(index).padStart(2, "0")}
          </span>
        )}
      </div>
      {(description || action) && (
        <div className="d:f ai:c jc:sb g:4 mt:2 fw:w">
          {description ? <p className="m:0 fs:sm lh:4 c:text-dim">{description}</p> : <span />}
          {action}
        </div>
      )}
    </div>
  );
}
