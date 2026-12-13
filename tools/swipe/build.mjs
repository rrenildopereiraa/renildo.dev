// Builds the gallery of swipe.renildo.dev from the files in swipe/:
// - swipe/files.json, the list of every file, with its size, dimensions and date
// - swipe/index.html, every file on one page, and swipe/<category>/index.html for each folder
// - swipe/thumbs/, a small WebP of every image and video, and a short clip of every video
// - swipe/assets/, the page script and skullet, copied from node_modules
// - swipe/vercel.json, the cache headers
//
// `node build.mjs --check` builds nothing and exits 1 if anything above is out of date.

import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { createRequire } from "node:module";
import { dirname, extname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "../../swipe");
const SITE = "https://swipe.renildo.dev";
const CHECK = process.argv.includes("--check");

// Folders and files that the build writes, or that are not for the gallery.
const SKIP = new Set(["assets", "thumbs", "index.html", "files.json", "vercel.json"]);
const KINDS = {
  ".jpg": "image",
  ".jpeg": "image",
  ".png": "image",
  ".webp": "image",
  ".gif": "image",
  ".svg": "vector",
  ".mp4": "video",
  ".webm": "video",
  ".mov": "video",
};

// How each folder reads on the page. A folder not listed here takes its own name.
const CATEGORIES = {
  stylecent: {
    title: "Stylecent",
    description: "Short silent videos and before/after images of components, built with Stylecent.",
  },
  prisharp: {
    title: "Prisharp",
    description: "Teardowns, sightings and launch videos for Prisharp, and its brand files.",
  },
};
const GROUPS = {
  brand: "Brand",
  spotted: "Spotted",
  teardown: "Teardowns",
};

const THUMB_WIDTH = 640;
const CLIP_WIDTH = 480;

// ---------------------------------------------------------------------------

const stale = [];
const write = (path, contents) => {
  const current = existsSync(path) ? readFileSync(path) : null;
  if (current?.equals(Buffer.from(contents))) return;
  if (CHECK) stale.push(relative(ROOT, path));
  else {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, contents);
  }
};

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true })
    .filter((entry) => !entry.name.startsWith(".") && !(dir === ROOT && SKIP.has(entry.name)))
    .flatMap((entry) => {
      const path = join(dir, entry.name);
      return entry.isDirectory() ? walk(path) : [path];
    });

const probe = (path) => {
  const out = execFileSync("ffprobe", [
    "-v",
    "error",
    "-select_streams",
    "v:0",
    "-show_entries",
    "stream=width,height:format=duration",
    "-of",
    "json",
    path,
  ]);
  const { streams, format } = JSON.parse(out.toString());
  const duration = Number(format?.duration);
  return {
    width: streams[0].width,
    height: streams[0].height,
    duration: Number.isFinite(duration) && duration > 0.1 ? Math.round(duration * 10) / 10 : null,
  };
};

const svgSize = (path) => {
  const svg = readFileSync(path, "utf8");
  const attr = (name) => Number(svg.match(new RegExp(`<svg[^>]*\\s${name}="([\\d.]+)`))?.[1]);
  const box = svg.match(/viewBox="[\d.-]+[ ,]+[\d.-]+[ ,]+([\d.]+)[ ,]+([\d.]+)"/);
  return {
    width: attr("width") || Number(box?.[1]) || 512,
    height: attr("height") || Number(box?.[2]) || 512,
    duration: null,
  };
};

const ffmpeg = (args) => execFileSync("ffmpeg", ["-y", "-v", "error", ...args]);

const makeThumb = (src, out, kind, duration) => {
  const scale = `scale='min(${THUMB_WIDTH},iw)':-2`;
  if (kind === "video") {
    // A frame a third of the way in: the first one is often an empty scene.
    const at = String(Math.max(0, (duration ?? 0) / 3).toFixed(2));
    ffmpeg([
      "-ss",
      at,
      "-i",
      src,
      "-frames:v",
      "1",
      "-vf",
      scale,
      "-c:v",
      "libwebp",
      "-quality",
      "74",
      out,
    ]);
  } else {
    ffmpeg(["-i", src, "-frames:v", "1", "-vf", scale, "-c:v", "libwebp", "-quality", "74", out]);
  }
};

const makeClip = (src, out) =>
  ffmpeg([
    "-i",
    src,
    "-t",
    "12",
    "-an",
    "-vf",
    `scale='min(${CLIP_WIDTH},iw)':-2,fps=30`,
    "-c:v",
    "libx264",
    "-preset",
    "slow",
    "-crf",
    "30",
    "-pix_fmt",
    "yuv420p",
    "-movflags",
    "+faststart",
    out,
  ]);

// ---------------------------------------------------------------------------

const manifestPath = join(ROOT, "files.json");
const previous = existsSync(manifestPath)
  ? new Map(JSON.parse(readFileSync(manifestPath, "utf8")).files.map((file) => [file.path, file]))
  : new Map();
const today = new Date().toISOString().slice(0, 10);

const files = walk(ROOT)
  .filter((path) => KINDS[extname(path).toLowerCase()])
  .map((abs) => {
    const path = relative(ROOT, abs).split(sep).join("/");
    const parts = path.split("/");
    const name = parts.at(-1);
    const kind = KINDS[extname(name).toLowerCase()];
    const hash = createHash("sha1").update(readFileSync(abs)).digest("hex").slice(0, 10);
    const known = previous.get(path);
    const same = known?.hash === hash;

    if (CHECK && !same) stale.push(path);
    const size = same ? known : kind === "vector" ? svgSize(abs) : probe(abs);

    const stem = path.slice(0, -extname(path).length);
    const thumb = kind === "vector" ? null : `thumbs/${stem}.${hash}.webp`;
    const clip = kind === "video" ? `thumbs/${stem}.${hash}.mp4` : null;

    // The folder is the category; a subfolder or a name prefix the page knows is the group.
    const prefix = name.split("-")[0];
    const group = parts.length > 2 ? parts[1] : GROUPS[prefix] ? prefix : null;

    return {
      path,
      name,
      category: parts.length > 1 ? parts[0] : "misc",
      group,
      kind,
      bytes: statSync(abs).size,
      width: size.width,
      height: size.height,
      duration: size.duration,
      hash,
      added: known?.added ?? today,
      thumb,
      clip,
    };
  })
  .sort((a, b) => b.added.localeCompare(a.added) || a.path.localeCompare(b.path));

// Thumbs are named by content hash, so a changed file gets a new one and the old one goes.
const wanted = new Set(files.flatMap((file) => [file.thumb, file.clip].filter(Boolean)));
for (const file of files) {
  for (const [out, make] of [
    [
      file.thumb,
      () => makeThumb(join(ROOT, file.path), join(ROOT, file.thumb), file.kind, file.duration),
    ],
    [file.clip, () => makeClip(join(ROOT, file.path), join(ROOT, file.clip))],
  ]) {
    if (!out || existsSync(join(ROOT, out))) continue;
    if (CHECK) stale.push(out);
    else {
      mkdirSync(dirname(join(ROOT, out)), { recursive: true });
      make();
      console.log(`made ${out}`);
    }
  }
}
const thumbsDir = join(ROOT, "thumbs");
if (existsSync(thumbsDir)) {
  for (const abs of walk(thumbsDir)) {
    const path = relative(ROOT, abs).split(sep).join("/");
    if (wanted.has(path)) continue;
    if (CHECK) stale.push(path);
    else rmSync(abs);
  }
}

// ---------------------------------------------------------------------------

const categories = [...new Set(files.map((file) => file.category))]
  .map((slug) => ({
    slug,
    title: CATEGORIES[slug]?.title ?? slug,
    description: CATEGORIES[slug]?.description ?? "",
    files: files.filter((file) => file.category === slug),
  }))
  .sort((a, b) => b.files.length - a.files.length);

write(
  manifestPath,
  `${JSON.stringify(
    {
      site: SITE,
      count: files.length,
      categories: categories.map(({ slug, title, files }) => ({
        slug,
        title,
        count: files.length,
      })),
      files: files.map((file) => ({ ...file, url: `${SITE}/${file.path}` })),
    },
    null,
    2,
  )}\n`,
);

// ---------------------------------------------------------------------------

const esc = (value) => String(value).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const formatBytes = (bytes) =>
  bytes < 1024
    ? `${bytes} B`
    : bytes < 1024 * 1024
      ? `${Math.round(bytes / 1024)} KB`
      : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

const formatDuration = (seconds) => {
  const s = Math.round(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

const label = (file) =>
  file.name
    .slice(0, -extname(file.name).length)
    .replace(/-\d+$/, (n) => ` ${n.slice(1)}`)
    .replaceAll("-", " ");

const meta = (file) =>
  [
    file.kind === "vector" ? "SVG" : `${file.width}×${file.height}`,
    file.duration ? formatDuration(file.duration) : null,
    formatBytes(file.bytes),
  ]
    .filter(Boolean)
    .join(" · ");

const count = (n, what) => `${n} ${what}${n === 1 ? "" : "s"}`;

// One card. Its link opens the raw file, so the page works without JavaScript;
// with it, the link opens the viewer instead. The thumbnail starts as a block
// the size of the card, which skullet draws as a skeleton; the script fetches
// the image as it nears the screen. Without JavaScript, <noscript> shows it.
const card = (file) => {
  const src = file.thumb ?? file.path;
  // Logos and marks are shown whole; everything else fills its square.
  const fit = file.kind === "vector" || file.group === "brand" ? "whole" : "fill";
  const img = `<img src="/${esc(src)}" alt="" width="${file.width}" height="${file.height}" loading="lazy" decoding="async" class="p:a i:0 w:100% h:100% ${fit === "whole" ? "of:sd" : "of:c"}" />`;

  return `
        <li data-file data-kind="${file.kind === "video" ? "video" : "image"}" data-search="${esc(`${file.path} ${label(file)}`.toLowerCase())}">
          <a href="/${esc(file.path)}" data-path="${esc(file.path)}" data-kind="${file.kind}" data-title="${esc(label(file))}" data-meta="${esc(meta(file))}"${file.thumb ? ` data-thumb="/${esc(file.thumb)}"` : ""}${file.clip ? ` data-clip="/${esc(file.clip)}"` : ""} class="d:b td:none c:text br:lg ow:0 fv:ow:2 fv:oo:2 fv:oc:focus">
            <span class="d:b p:r ar:1/1 o:h br:lg bw:1 bc:border bg:surface-2">
              <skullet-reveal loading data-src="/${esc(src)}" data-width="${file.width}" data-height="${file.height}"${fit === "whole" ? ' data-fit="whole"' : ""} class="d:b w:100% h:100%"><span skullet-block class="d:b w:100% ar:1/1"></span><noscript>${img}</noscript></skullet-reveal>
              ${file.kind === "video" ? `<span aria-hidden="true" class="p:a b:2 r:2 px:2 py:1 br:sm fs:xs lh:4 ff:m bg:black/60 c:white">${formatDuration(file.duration ?? 0)}</span>` : ""}
            </span>
            <span class="d:b mt:2 fs:sm c:text ws:nw o:h to:e">${esc(label(file))}</span>
            <span class="d:b fs:xs c:text-dim ff:m">${esc(meta(file))}</span>
          </a>
        </li>`;
};

const grid = (list) => `
      <ul role="list" class="d:g gtc:2 @md:gtc:3 @lg:gtc:4 cg:4 rg:6 @sm:cg:5 @sm:rg:7 m:0 p:0 lst:none">${list.map(card).join("")}
      </ul>`;

const groupsOf = (category) => {
  const loose = category.files.filter((file) => !file.group);
  const named = [...new Set(category.files.map((file) => file.group).filter(Boolean))].map(
    (slug) => ({
      slug,
      title: GROUPS[slug] ?? slug,
      files: category.files.filter((file) => file.group === slug),
    }),
  );
  return { loose, named };
};

const section = (category, { linked }) => {
  const { loose, named } = groupsOf(category);
  const heading = linked
    ? `<a href="/${category.slug}/" class="c:text td:none h:c:accent">${esc(category.title)}</a>`
    : esc(category.title);

  return `
    <section data-section aria-labelledby="${category.slug}" class="mt:14">
      <div class="d:f ai:b jc:sb g:4 mb:5 pb:3 bbw:1 bc:border">
        <h2 id="${category.slug}" class="m:0 fs:xl fw:600">${heading}</h2>
        <span class="fs:xs c:text-dim ff:m">${count(category.files.length, "file")}</span>
      </div>
      ${loose.length ? grid(loose) : ""}
      ${named
        .map(
          (group) => `
      <div data-section class="mt:10">
        <h3 id="${category.slug}-${group.slug}" class="mt:0 mb:4 fs:sm fw:600 c:text-dim tt:u ls:4">${esc(group.title)} <span class="ff:m fw:400">${group.files.length}</span></h3>
        ${grid(group.files)}
      </div>`,
        )
        .join("")}
    </section>`;
};

const page = ({ slug, title, description, sections }) => {
  const nav = [{ slug: "", title: "All", files }, ...categories]
    .map((item) => {
      const current = item.slug === slug;
      return `<a href="/${item.slug ? `${item.slug}/` : ""}"${current ? ' aria-current="page"' : ""} class="d:if ai:c g:2 h:8 px:3 br:9999 fs:sm td:none ws:nw ${current ? "bg:fill c:on-fill" : "c:text-dim h:bg:surface-2 h:c:text"}">${esc(item.title)} <span class="fs:xs ff:m o:70">${item.files.length}</span></a>`;
    })
    .join("\n          ");
  const path = slug ? `/${slug}/` : "/";
  const fullTitle = slug ? `${title} · swipe` : "swipe";

  return `<!doctype html>
<html lang="en" class="cs:ld">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${esc(fullTitle)}</title>
    <meta name="description" content="${esc(description)}" />
    <link rel="canonical" href="${SITE}${path}" />
    <meta property="og:title" content="${esc(fullTitle)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:url" content="${SITE}${path}" />
    <meta name="theme-color" media="(prefers-color-scheme: light)" content="#f8f9fe" />
    <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#151724" />
    <link rel="icon" href="https://renildo.dev/favicon.svg" type="image/svg+xml" />
    <link rel="stylesheet" href="/assets/swipe.css" />
    <link rel="stylesheet" href="/assets/skullet.css" />
    <link rel="modulepreload" href="/assets/skullet.mjs" />
    <script type="module" src="/assets/client.js"></script>
    <noscript><link rel="stylesheet" href="/assets/noscript.css" /></noscript>
  </head>
  <body class="m:0 bg:page c:text ff:d lh:4">
    <a href="#files" class="p:a l:4 t:-12 f:t:4 zi:10 px:3 py:2 br:md bg:fill c:on-fill td:none">Skip to the files</a>
    <div class="mx:auto max-w:300 px:5 pb:24 @sm:px:8">
      <header class="pt:12 @sm:pt:16">
        <p class="m:0 fs:xs ff:m c:text-dim"><a href="https://renildo.dev" class="c:text-dim td:none h:c:accent">renildo.dev</a> / swipe</p>
        <h1 class="mt:3 mb:0 fs:3xl fw:700 lh:2 tw:b">${esc(title)}</h1>
        <p class="mt:3 mb:0 max-w:140 fs:md c:text-dim tw:p">${esc(description)}</p>
      </header>

      <nav aria-label="Categories" class="d:f g:2 mt:8 ox:auto pb:1">
          ${nav}
      </nav>

      <div class="d:f fw:w ai:c g:3 mt:4">
        <div role="group" aria-label="Type" class="d:if p:1 g:1 br:9999 bg:well bs-o:sunk">
          <button type="button" data-type="all" aria-pressed="true" class="h:7 px:3 br:9999 bw:0 fs:sm c:p bg:transparent c:text-dim pressed:bg:raised pressed:c:label pressed:bs-o:key">All</button>
          <button type="button" data-type="image" aria-pressed="false" class="h:7 px:3 br:9999 bw:0 fs:sm c:p bg:transparent c:text-dim pressed:bg:raised pressed:c:label pressed:bs-o:key">Images</button>
          <button type="button" data-type="video" aria-pressed="false" class="h:7 px:3 br:9999 bw:0 fs:sm c:p bg:transparent c:text-dim pressed:bg:raised pressed:c:label pressed:bs-o:key">Videos</button>
        </div>
        <label class="d:if ai:c f:1 min-w:48 max-w:80 h:9 px:3 br:9999 bw:1 bc:border bg:field fw:bc:focus">
          <input type="search" data-search-input aria-label="Search files" placeholder="Search ${files.length} files" autocomplete="off" class="w:100% bw:0 bg:transparent fs:md c:text os:none p::c:text-dim" />
        </label>
        <p data-status aria-live="polite" class="m:0 fs:xs ff:m c:text-dim"></p>
      </div>

      <main id="files">${sections}
        <p data-empty hidden class="mt:14 fs:md c:text-dim">No file matches that search.</p>
      </main>

      <footer class="mt:24 pt:5 btw:1 bc:border fs:xs c:text-dim ff:m d:f fw:w jc:sb g:3">
        <span>Free to link. Every file has a stable address: ${SITE}/&lt;path&gt;</span>
        <a href="/files.json" class="c:text-dim h:c:accent">files.json</a>
      </footer>
    </div>

    <dialog data-viewer aria-labelledby="viewer-title" class="p:0 m:auto w:100% max-w:100% h:100% max-h:100% bw:0 bg:page c:text">
      <div class="d:f fd:c h:100%">
        <div class="d:f ai:c g:3 px:4 py:3 bbw:1 bc:border">
          <div class="f:1 min-w:0">
            <h2 id="viewer-title" data-viewer-title class="m:0 fs:sm fw:600 ws:nw o:h to:e"></h2>
            <p data-viewer-meta class="m:0 fs:xs ff:m c:text-dim"></p>
          </div>
          <button type="button" data-copy class="h:8 px:3 br:md bw:1 bc:rim bg:raised bs-o:key fs:sm c:label c:p h:bg:well">Copy link</button>
          <a data-download download class="d:if ai:c h:8 px:3 br:md bw:1 bc:rim bg:raised bs-o:key fs:sm c:label td:none h:bg:well">Download</a>
          <button type="button" data-close aria-label="Close" class="d:if ai:c jc:c w:8 h:8 br:md bw:0 bg:transparent fs:lg c:text-dim c:p h:bg:surface-2 h:c:text">✕</button>
        </div>
        <div class="p:r f:1 min-h:0 d:f ai:c jc:c p:4 @sm:p:8">
          <div data-viewer-media class="d:f ai:c jc:c w:100% h:100%"></div>
          <div class="p:a i:0 d:f ai:c jc:sb px:2 pe:none @sm:px:4">
            <button type="button" data-prev aria-label="Previous file" class="pe:auto w:10 h:10 br:9999 bw:1 bc:rim bg:raised bs-o:key c:label c:p h:bg:well">←</button>
            <button type="button" data-next aria-label="Next file" class="pe:auto w:10 h:10 br:9999 bw:1 bc:rim bg:raised bs-o:key c:label c:p h:bg:well">→</button>
          </div>
        </div>
      </div>
    </dialog>
  </body>
</html>
`;
};

write(
  join(ROOT, "index.html"),
  page({
    slug: "",
    title: "swipe",
    description: `Every file on swipe.renildo.dev in one place: ${files.length} images and videos I made for posts, free to link.`,
    sections: categories.map((category) => section(category, { linked: true })).join(""),
  }),
);
for (const category of categories) {
  write(
    join(ROOT, category.slug, "index.html"),
    page({
      slug: category.slug,
      title: category.title,
      description:
        category.description || `${count(category.files.length, "file")} in ${category.slug}.`,
      sections: section(category, { linked: false }),
    }),
  );
}

// ---------------------------------------------------------------------------

// Cache headers. Media keeps an hour; thumbnails are named by hash, so they never change;
// the pages, the list and the page script are checked on every visit.
const fresh = [
  "/",
  "/index.html",
  "/files.json",
  "/assets/(.*)",
  ...categories.flatMap(({ slug }) => [`/${slug}`, `/${slug}/`, `/${slug}/index.html`]),
];
const header = (source, value) => ({ source, headers: [{ key: "Cache-Control", value }] });
write(
  join(ROOT, "vercel.json"),
  `${JSON.stringify(
    {
      $schema: "https://openapi.vercel.sh/vercel.json",
      headers: [
        header("/(.*)", "public, max-age=3600"),
        header("/thumbs/(.*)", "public, max-age=31536000, immutable"),
        ...fresh.map((source) => header(source, "public, max-age=0, must-revalidate")),
      ],
    },
    null,
    2,
  )}\n`,
);

// The page script and skullet, served from swipe.renildo.dev itself: no CDN, no build step there.
const require = createRequire(import.meta.url);
const skullet = dirname(dirname(require.resolve("skullet")));
const assets = join(ROOT, "assets");
write(join(assets, "skullet.mjs"), readFileSync(join(skullet, "dist/index.mjs")));
write(
  join(assets, "skullet-element.mjs"),
  readFileSync(join(skullet, "dist/element/index.mjs"), "utf8").replace(
    /from\s*(['"])skullet\1/,
    "from'./skullet.mjs'",
  ),
);
// skullet's stylesheet, then renildo.dev's skeleton colors, so both sites match.
const { SKELETON_THEME } = await import("../../src/lib/skeleton.ts");
write(
  join(assets, "skullet.css"),
  `${readFileSync(join(skullet, "dist/styles.css"), "utf8")}
:root {
  --skullet-base: ${SKELETON_THEME.light.base};
  --skullet-highlight: ${SKELETON_THEME.light.highlight};
  --skullet-radius: ${SKELETON_THEME.radius};
}
`,
);
write(join(assets, "client.js"), readFileSync(join(HERE, "client.js")));
write(
  join(assets, "noscript.css"),
  "skullet-reveal[loading] { visibility: visible !important; }\n",
);

if (CHECK) {
  if (stale.length) {
    console.error(
      `swipe/ is out of date. Run \`pnpm --dir tools/swipe build\`.\n  ${stale.join("\n  ")}`,
    );
    process.exit(1);
  }
  console.log(`swipe/ is up to date: ${count(files.length, "file")}.`);
} else {
  console.log(
    `built swipe/: ${count(files.length, "file")} in ${`${categories.length} categories`}.`,
  );
}
