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

// The tactile language of src/components/ui: controls are raised keys
// (bg:raised bs-o:key) that sit in sunk wells (bg:well bs-o:sunk), and shrink
// a little while pressed. Cards are raised too, their thumbnail set into a well.
const FOCUS = "ow:0 oc:focus/40 fv:os:s fv:ow:3 fv:oo:0 fv:bc:focus";
const FOCUS_WITHIN = "ow:0 oc:focus/40 fw:os:s fw:ow:3 fw:oo:0 fw:bc:focus";
const PRESS = "tdu:150 ttf:out-quart a:s:98 wc:s @prm:tp:none @prm:a:s:100";
const KEY = `d:if ai:c jc:c g:2 bw:1 fw:500 us:none c:p fs:sm ${PRESS} ${FOCUS}`;
const TEXT_KEY = "h:8 px:3 br:lg";
const SECONDARY = `${KEY} bg:raised bs-o:key bc:rim c:label td:none h:bg:well`;
const PRIMARY = `${KEY} bg:fill bc:edge c:on-fill bs-o:key-fill td:none h:o:90`;
const BADGE = "d:if ai:c px:2 br:9999 bw:1 bc:rim bg:chip bs-o:key fs:xs lh:4 ff:m c:label";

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
          <a href="/${esc(file.path)}" data-path="${esc(file.path)}" data-kind="${file.kind}" data-title="${esc(label(file))}" data-meta="${esc(meta(file))}"${file.thumb ? ` data-thumb="/${esc(file.thumb)}"` : ""}${file.clip ? ` data-clip="/${esc(file.clip)}"` : ""} class="d:b p:1 br:xl bw:1 bc:line bg:raised bs-o:key c:label td:none tp:a h:bs-o:pop ${PRESS} ${FOCUS}">
            <span class="d:b p:r ar:1/1 o:h br:calc(0.4375rem) bg:well bs-o:sunk">
              <skullet-reveal loading data-src="/${esc(src)}" data-width="${file.width}" data-height="${file.height}"${fit === "whole" ? ' data-fit="whole"' : ""} class="d:b w:100% h:100%"><span skullet-block class="d:b w:100% ar:1/1"></span><noscript>${img}</noscript></skullet-reveal>
              ${file.kind === "video" ? `<span aria-hidden="true" class="p:a b:2 r:2 ${BADGE}">${formatDuration(file.duration ?? 0)}</span>` : ""}
            </span>
            <span class="d:b px:2 pt:2 pb:1">
              <span class="d:b fs:sm fw:500 c:label ws:nw o:h to:e">${esc(label(file))}</span>
              <span class="d:b fs:xs c:hint ff:m ws:nw o:h to:e">${esc(meta(file))}</span>
            </span>
          </a>
        </li>`;
};

const grid = (list) => `
      <ul role="list" class="d:g gtc:2 @md:gtc:3 @lg:gtc:4 g:3 @sm:g:4 m:0 p:0 lst:none">${list.map(card).join("")}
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
    ? `<a href="/${category.slug}/" class="c:label td:none h:c:accent">${esc(category.title)}</a>`
    : esc(category.title);

  return `
    <section data-section aria-labelledby="${category.slug}" class="mt:10">
      <div class="d:f ai:c g:3 mb:4">
        <h2 id="${category.slug}" class="m:0 fs:lg fw:600 c:label">${heading}</h2>
        <span class="${BADGE}">${category.files.length}</span>
      </div>
      ${loose.length ? grid(loose) : ""}
      ${named
        .map(
          (group) => `
      <div data-section class="mt:8">
        <div class="d:f ai:c g:2 mb:3">
          <h3 id="${category.slug}-${group.slug}" class="m:0 fs:xs fw:500 c:hint tt:u ls:4">${esc(group.title)}</h3>
          <span class="${BADGE}">${group.files.length}</span>
        </div>
        ${grid(group.files)}
      </div>`,
        )
        .join("")}
    </section>`;
};

const page = ({ slug, title, description, sections }) => {
  const tabs = [{ slug: "", title: "All", files }, ...categories]
    .map((item) => {
      const current = item.slug === slug;
      return `<a href="/${item.slug ? `${item.slug}/` : ""}"${current ? ' aria-current="page"' : ""} class="d:if ai:c g:2 h:8 px:3 br:lg bw:1 fs:sm fw:500 td:none ws:nw us:none ${PRESS} ${FOCUS} ${current ? "bg:raised bs-o:key bc:rim c:label" : "bc:transparent c:hint h:c:label"}">${esc(item.title)}<span class="fs:xs ff:m fw:400 c:hint">${item.files.length}</span></a>`;
    })
    .join("\n            ");
  const types = [
    ["all", "All"],
    ["image", "Images"],
    ["video", "Videos"],
  ]
    .map(
      ([value, text]) =>
        `<button type="button" data-type="${value}" aria-pressed="${value === "all"}" class="p:r zi:10 h:8 px:3 br:lg bw:0 bg:transparent fs:sm fw:500 us:none c:p c:hint h:c:label pressed:c:label ${PRESS} ${FOCUS}">${text}</button>`,
    )
    .join("\n            ");
  const crumbs = [
    { href: "https://renildo.dev", text: "renildo.dev" },
    { href: "/", text: "swipe" },
    ...(slug ? [{ href: `/${slug}/`, text: title }] : []),
  ];
  const breadcrumb = crumbs
    .map((crumb, i) =>
      i === crumbs.length - 1
        ? `<li class="d:f ai:c"><h1 class="m:0 fs:sm fw:500 c:label" aria-current="page">${esc(crumb.text)}</h1></li>`
        : `<li class="d:f ai:c g:2"><a href="${crumb.href}" class="c:hint td:none h:c:accent br:sm ${FOCUS}">${esc(crumb.text)}</a><span aria-hidden="true" class="c:hint o:50">/</span></li>`,
    )
    .join("");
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
  <body class="m:0 bg:page c:label ff:d lh:4">
    <a href="#files" class="p:a l:4 t:-12 f:t:4 zi:30 ${PRIMARY} ${TEXT_KEY}">Skip to the files</a>
    <div class="mx:auto max-w:300 px:4 pb:24 @sm:px:8">
      <nav aria-label="Breadcrumb" class="pt:8 @sm:pt:12">
        <ol class="d:f fw:w ai:c g:2 m:0 p:0 lst:none fs:sm ff:m">${breadcrumb}</ol>
      </nav>

      <div class="d:f fw:w ai:c g:3 mt:6">
        <nav aria-label="Categories" class="d:f p:1 g:1 br:xl bg:well bs-o:sunk ox:auto max-w:100%">
            ${tabs}
        </nav>
        <div role="group" aria-label="Type" data-types class="p:r d:f p:1 g:1 br:xl bg:well bs-o:sunk">
            <span aria-hidden="true" data-key class="p:a l:0 t:0 zi:0 o:0 bg:raised bs-o:key bw:1 bc:rim br:lg"></span>
            ${types}
        </div>
        <label class="d:f ai:c g:2 f:1 min-w:48 max-w:80 h:10 px:3 br:lg bw:1 bc:rim bg:field bs-o:sunk ${FOCUS_WITHIN}">
          <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="d:b fs:0 c:hint"><path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" /><path d="M21 21l-6 -6" /></svg>
          <input type="search" data-search-input aria-label="Search files" placeholder="Search ${files.length} files" autocomplete="off" class="w:100% bw:0 bg:transparent fs:md @sm:fs:sm c:label os:none p::c:hint" />
          <kbd aria-hidden="true" class="${BADGE} @pc:d:none">/</kbd>
        </label>
        <p data-status aria-live="polite" class="m:0 fs:xs ff:m c:hint"></p>
      </div>

      <main id="files">${sections}
        <p data-empty hidden class="mt:10 p:6 br:xl bg:well bs-o:sunk fs:sm c:hint ta:c">No file matches that search.</p>
      </main>

      <footer class="mt:16 d:f fw:w ai:c jc:sb g:3 fs:xs ff:m c:hint">
        <span>Free to link: ${SITE}/&lt;path&gt;</span>
        <a href="/files.json" class="${SECONDARY} ${TEXT_KEY}">files.json</a>
      </footer>
    </div>

    <dialog data-viewer aria-labelledby="viewer-title" class="p:0 m:auto w:100% max-w:100% h:100% max-h:100% bw:0 bg:well c:label">
      <div class="d:f fd:c h:100%">
        <div class="d:f ai:c g:2 px:3 py:2 bbw:1 bc:line bg:raised bs-o:key @sm:px:4">
          <div class="f:1 min-w:0">
            <h2 id="viewer-title" data-viewer-title class="m:0 fs:sm fw:600 ws:nw o:h to:e"></h2>
            <p data-viewer-meta class="m:0 fs:xs ff:m c:hint ws:nw o:h to:e"></p>
          </div>
          <button type="button" data-copy class="${SECONDARY} ${TEXT_KEY}">Copy link</button>
          <a data-download download class="${PRIMARY} ${TEXT_KEY}">Download</a>
          <button type="button" data-close aria-label="Close" class="${SECONDARY} w:8 h:8 br:lg">✕</button>
        </div>
        <div class="p:r f:1 min-h:0 d:f ai:c jc:c p:4 @sm:p:10">
          <div data-viewer-media class="d:f ai:c jc:c w:100% h:100%"></div>
          <div class="p:a i:0 d:f ai:c jc:sb px:2 pe:none @sm:px:4">
            <button type="button" data-prev aria-label="Previous file" class="pe:auto ${SECONDARY} w:10 h:10 br:9999">←</button>
            <button type="button" data-next aria-label="Next file" class="pe:auto ${SECONDARY} w:10 h:10 br:9999">→</button>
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
