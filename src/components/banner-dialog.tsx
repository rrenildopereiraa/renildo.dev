"use client";

// biome-ignore-all lint/performance/noImgElement: the preview is the PNG being downloaded

import { useState } from "react";
import {
  BANNER_LIMITS,
  type BannerScale,
  bannerFile,
  bannerHref,
  clampBannerSize,
  DEFAULT_BANNER_SIZE,
} from "@/lib/banner-formats.ts";
import { MONO_STYLE } from "@/lib/fonts.ts";
import Dialog from "./ui/dialog.tsx";
import Toggle from "./ui/toggle.tsx";
import ToggleGroup from "./ui/toggle-group.tsx";

/** Saves a file the browser already serves, under its own name. */
function save(href: string, name: string) {
  const link = document.createElement("a");
  link.href = href;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
}

function Dimension({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: string;
  min: number;
  max: number;
  onChange: (value: string) => void;
}) {
  return (
    <label className="d:f fd:c g:2 min-w:0">
      <span className="c:label fs:sm fw:500 us:none">{label}</span>
      <input
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h:9 w:100% px:3 br:lg bw:1 bs:s bc:rim bg:field c:label fs:sm fv:os:s fv:oo:2 fv:oc:accent"
      />
    </label>
  );
}

/**
 * The banner builder: any width and height, a preview of exactly the file it
 * saves, and nothing in the page that a recruiter would stumble into.
 */
export function BannerDialog({
  open = false,
  onOpenChange,
}: {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const [width, setWidth] = useState(String(DEFAULT_BANNER_SIZE.width));
  const [height, setHeight] = useState(String(DEFAULT_BANNER_SIZE.height));
  const [scale, setScale] = useState<BannerScale>(1);

  const typed = {
    width: Number.parseInt(width, 10) || DEFAULT_BANNER_SIZE.width,
    height: Number.parseInt(height, 10) || DEFAULT_BANNER_SIZE.height,
  };
  const size = clampBannerSize(typed);
  const file = bannerFile(size, scale);
  const href = bannerHref(size, scale);
  const tall = size.height > size.width;

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      size="sm"
      title="Banner"
      description="Every project's favicon on one image. Starts at YouTube's 2048 × 1152 banner size."
      confirmLabel="Download"
      onConfirm={() => save(href, file)}
    >
      <div className="d:f jc:c p:2 br:lg bw:1 bs:s bc:rim bg:well">
        <img
          key={href}
          src={href}
          alt={`${size.width} by ${size.height} banner preview`}
          width={size.width}
          height={size.height}
          className={`d:b h:auto br:md ${tall ? "w:auto max-h:48" : "w:100%"}`}
        />
      </div>

      <div className="d:g g:3 gtc:2">
        <Dimension
          label="Width"
          value={width}
          min={BANNER_LIMITS.minWidth}
          max={BANNER_LIMITS.maxWidth}
          onChange={setWidth}
        />
        <Dimension
          label="Height"
          value={height}
          min={BANNER_LIMITS.minHeight}
          max={BANNER_LIMITS.maxHeight}
          onChange={setHeight}
        />
      </div>

      <div className="d:f ai:fe jc:sb g:3">
        <ToggleGroup
          label="Scale"
          value={[String(scale)]}
          onValueChange={(value) => value[0] && setScale(Number(value[0]) as BannerScale)}
        >
          <Toggle value="1" label="1×" size="sm" />
          <Toggle value="2" label="2×" size="sm" />
        </ToggleGroup>

        <p className="m:0 fs:xs c:hint" style={MONO_STYLE}>
          {size.width * scale}×{size.height * scale} px · PNG
        </p>
      </div>
    </Dialog>
  );
}
