/** A label and a line of text, for facts and rules. */
export type Row = { label: string; text: string };

/** One color of the palette, in its light and dark scheme. */
export type BrandColor = {
  name: string;
  light: string;
  dark: string;
  /** Rough share of a layout, in percent. The bar adds them up. */
  share: number;
};

/** A text color on a background, checked for contrast on the page. */
export type ColorPair = { label: string; background: string; foreground: string };

/** A typeface of the brand, with the CSS stack the page renders it in. */
export type Typeface = {
  name: string;
  family: string;
  weight: number;
  role: string;
  notes: string;
};

/** The family, weight and tracking of one side of the type scale. */
export type TypeRole = { family: string; name: string; weight: number; tracking: string };

/** A file to download, served from `public/`. */
export type BrandFile = { label: string; href: string };

/** One downloadable asset: a preview on its tile, and its files by format. */
export type BrandExport = {
  label: string;
  preview: string;
  /** `cover` fills the tile with the preview itself, for images such as the share image. */
  tile: "light" | "dark" | "cover";
  files: BrandFile[];
};

/** A screenshot of a live page, written by `tools/brand-shots.ts`. */
export type Screenshot = { url: string; image: string };

/**
 * Everything one brand guide page shows. The page reads nothing else, so a new
 * project is a new file in `src/brand/`.
 */
export type BrandGuide = {
  slug: string;
  name: string;
  tagline: string;
  intro: string;
  facts: Row[];
  /** The project's site, without the scheme. */
  site: string;
  marks: {
    /** Logo with wordmark, for light and dark backgrounds. */
    logoLight: string;
    logoDark: string;
    /** The mark alone. */
    markLight: string;
    markDark: string;
    /** Width over height of the logo file, so lockups keep their shape. */
    logoRatio: number;
    /** Width over height of the mark file. */
    markRatio: number;
    lightNote: string;
    darkNote: string;
    placement: Row[];
  };
  /** Tile colors behind the marks. */
  tiles: { light: string; dark: string };
  colors: BrandColor[];
  pairs: ColorPair[];
  colorRules: Row[];
  typefaces: Typeface[];
  scale: { heading: TypeRole; body: TypeRole; base: number; ratio: number; sample: string };
  voice: Row[];
  openGraph: { image: string };
  screenshots: Screenshot[];
  exports: BrandExport[];
};
