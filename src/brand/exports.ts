import type { BrandExport } from "./types.ts";

/** The downloads every guide offers, from the files in `public/brand/<slug>`. */
export function brandExports(slug: string): BrandExport[] {
  const dir = `/brand/${slug}`;
  const both = (name: string) => [
    { label: "SVG", href: `${dir}/${name}.svg` },
    { label: "PNG", href: `${dir}/${name}.png` },
  ];
  return [
    {
      label: "Logo, light",
      preview: `${dir}/${slug}-logo-on-light.svg`,
      tile: "light",
      files: both(`${slug}-logo-on-light`),
    },
    {
      label: "Logo, dark",
      preview: `${dir}/${slug}-logo-on-dark.svg`,
      tile: "dark",
      files: both(`${slug}-logo-on-dark`),
    },
    {
      label: "Mark, light",
      preview: `${dir}/${slug}-mark-on-light.svg`,
      tile: "light",
      files: both(`${slug}-mark-on-light`),
    },
    {
      label: "Mark, dark",
      preview: `${dir}/${slug}-mark-on-dark.svg`,
      tile: "dark",
      files: both(`${slug}-mark-on-dark`),
    },
    {
      label: "App icon",
      preview: `${dir}/icon.svg`,
      tile: "light",
      files: [{ label: "SVG", href: `${dir}/icon.svg` }],
    },
    {
      label: "Open Graph",
      preview: `${dir}/og.png`,
      tile: "cover",
      files: [{ label: "PNG", href: `${dir}/og.png` }],
    },
  ];
}
