import createMDX from "@next/mdx";
import eclipsa from "./src/themes/eclipsa.json" with { type: "json" };
import eclipsaLight from "./src/themes/eclipsa-light.json" with { type: "json" };

const nextConfig = {
  reactStrictMode: true,
  pageExtensions: ["ts", "tsx", "mdx"],
  async redirects() {
    return [
      { source: "/projects", destination: "/project", permanent: true },
      {
        source: "/projects/:slug",
        destination: "/project/:slug",
        permanent: true,
      },
    ];
  },
};

const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm"],
    rehypePlugins: [
      [
        "@shikijs/rehype",
        {
          themes: { light: eclipsaLight, dark: eclipsa },
          defaultColor: "light-dark()",
          cssVariablePrefix: "--s-",
        },
      ],
    ],
  },
});

export default withMDX(nextConfig);
