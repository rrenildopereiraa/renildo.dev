// Banner sizes and file names, free of Node APIs so the download dialog can
// read them in the browser. `banner.tsx` draws the image.

export type BannerScale = 1 | 2;

export type BannerSize = {
  width: number;
  height: number;
};

/** YouTube's own banner ratio, the size the builder starts on. */
export const DEFAULT_BANNER_SIZE: BannerSize = { width: 2048, height: 1152 };

export const BANNER_LIMITS = {
  minWidth: 320,
  minHeight: 200,
  maxWidth: 4096,
  maxHeight: 4096,
  maxPixels: 4096 * 4096,
} as const;

/** A row count that keeps the tiles about the same size at any canvas. */
export function bannerRows(height: number) {
  return Math.min(30, Math.max(2, Math.round(height / 140)));
}

export function isBannerSize(width: number, height: number) {
  return (
    Number.isInteger(width) &&
    Number.isInteger(height) &&
    width >= BANNER_LIMITS.minWidth &&
    width <= BANNER_LIMITS.maxWidth &&
    height >= BANNER_LIMITS.minHeight &&
    height <= BANNER_LIMITS.maxHeight &&
    width * height <= BANNER_LIMITS.maxPixels
  );
}

/** Clamps typed values into the range the image route accepts. */
export function clampBannerSize(size: BannerSize): BannerSize {
  const width = Math.min(
    BANNER_LIMITS.maxWidth,
    Math.max(BANNER_LIMITS.minWidth, Math.round(size.width)),
  );
  const height = Math.min(
    BANNER_LIMITS.maxHeight,
    Math.max(BANNER_LIMITS.minHeight, Math.round(size.height)),
  );

  if (width * height <= BANNER_LIMITS.maxPixels) return { width, height };

  const ratio = Math.sqrt(BANNER_LIMITS.maxPixels / (width * height));
  return {
    width: Math.max(BANNER_LIMITS.minWidth, Math.floor(width * ratio)),
    height: Math.max(BANNER_LIMITS.minHeight, Math.floor(height * ratio)),
  };
}

export function bannerFile(size: BannerSize, scale: BannerScale = 1) {
  return `banner-${size.width}x${size.height}${scale === 2 ? "@2x" : ""}.png`;
}

export function bannerHref(size: BannerSize, scale: BannerScale = 1) {
  const params = new URLSearchParams({
    width: String(size.width),
    height: String(size.height),
  });
  if (scale === 2) params.set("scale", "2");
  return `/banner/image?${params}`;
}
