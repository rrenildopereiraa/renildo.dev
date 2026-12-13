// Builds the gallery of swipe.renildo.dev from the files in swipe/:
// - swipe/files.json, the list of every file, with its size, dimensions and date
// - swipe/index.html, every file on one page, and swipe/<category>/index.html for each folder
// - swipe/thumbs/, a small WebP of every image and video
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
    description: "Teardowns, sightings and launch videos for Prisharp.",
  },
};
const GROUPS = {
  spotted: "Spotted",
  teardown: "Teardowns",
};

const THUMB_WIDTH = 640;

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
    };
  })
  .sort((a, b) => b.added.localeCompare(a.added) || a.path.localeCompare(b.path));

// Thumbs are named by content hash, so a changed file gets a new one and the old one goes.
const wanted = new Set(files.map((file) => file.thumb).filter(Boolean));
for (const file of files) {
  for (const [out, make] of [
    [
      file.thumb,
      () => makeThumb(join(ROOT, file.path), join(ROOT, file.thumb), file.kind, file.duration),
    ],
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
  ].filter(Boolean);

const count = (n, what) => `${n} ${what}${n === 1 ? "" : "s"}`;

// The tactile language of src/components/ui: controls are raised keys
// (bg:raised bs-o:key) that sit in sunk wells (bg:well bs-o:sunk), and shrink
// a little while pressed. The stage is raised too, its file set into a well.
const FOCUS = "ow:0 oc:focus/40 fv:os:s fv:ow:3 fv:oo:0 fv:bc:focus";
const PRESS = "tdu:150 ttf:out-quart a:s:98 wc:s @prm:tp:none @prm:a:s:100";
const KEY = `d:if ai:c jc:c g:2 bw:1 fw:500 us:none c:p fs:sm ${PRESS} ${FOCUS}`;
const TEXT_KEY = "h:9 px:4 br:lg";
const SECONDARY = `${KEY} bg:raised bs-o:key bc:rim c:label td:none h:bg:well`;
const PRIMARY = `${KEY} bg:fill bc:edge c:on-fill bs-o:key-fill td:none h:o:90`;
const ROUND = `${KEY} bg:raised bs-o:key bc:rim c:label h:bg:well br:9999`;

// Icons from Tabler Icons (tabler.io/icons), the set renildo.dev uses, as
// plain SVG: player-play-filled, chevron-left, chevron-right, link, check,
// arrows-maximize, download and layout-grid.
const icon = (paths, size = 18) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="d:b fs:0">${paths}</svg>`;
const play = (size) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" fill="currentColor" class="d:b fs:0"><path d="M6 4v16a1 1 0 0 0 1.524 .852l13 -8a1 1 0 0 0 0 -1.704l-13 -8a1 1 0 0 0 -1.524 .852z" /></svg>`;
const PREV = icon('<path d="M15 6l-6 6l6 6" />');
const NEXT = icon('<path d="M9 6l6 6l-6 6" />');
const LINK = icon(
  '<path d="M9 15l6 -6" /><path d="M11 6l.463 -.536a5 5 0 0 1 7.071 7.072l-.534 .464" /><path d="M13 18l-.397 .534a5.068 5.068 0 0 1 -7.127 0a4.972 4.972 0 0 1 0 -7.071l.524 -.463" />',
);
const CHECK_ICON = icon('<path d="M5 12l5 5l10 -10" />');
const MAXIMIZE = icon(
  '<path d="M16 4l4 0l0 4" /><path d="M14 10l6 -6" /><path d="M8 20l-4 0l0 -4" /><path d="M4 20l6 -6" /><path d="M16 20l4 0l0 -4" /><path d="M14 14l6 6" /><path d="M8 4l-4 0l0 4" /><path d="M4 4l6 6" />',
);
const DOWNLOAD = icon(
  '<path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" /><path d="M7 11l5 5l5 -5" /><path d="M12 4l0 12" />',
);
const GRID = icon(
  '<path d="M4 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -4" /><path d="M14 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -4" /><path d="M4 15a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -4" /><path d="M14 15a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -4" />',
);

// Each project's tab shows the project's own icon: tools/swipe/icons/<slug>.svg,
// copied to swipe/assets/icons/ and loaded as an image, so its own styles stay
// inside it.
const projectIcon = (slug) =>
  existsSync(join(HERE, "icons", `${slug}.svg`))
    ? `<img src="/assets/icons/${slug}.svg" alt="" width="18" height="18" class="d:b fs:0" />`
    : null;

// The meta line: each fact in its own span, spaced apart instead of joined
// by a separator.
const facts = (parts) => parts.map((part) => `<span class="ws:nw">${esc(part)}</span>`).join("");

// The files of a page, in the order the strip shows them: a category's loose
// files first, then each of its groups.
const ordered = (list) => {
  const loose = list.filter((file) => !file.group);
  const groups = [...new Set(list.map((file) => file.group).filter(Boolean))];
  return [...loose, ...groups.flatMap((group) => list.filter((file) => file.group === group))];
};

// One thumbnail in the strip. Its link opens the raw file, so the page works
// without JavaScript; with it, the link puts the file on the stage. The
// thumbnail starts as a block, which skullet draws as a skeleton, and the
// script fetches the image as it nears the screen.
const thumb = (file, index) => {
  const src = file.thumb ?? file.path;
  const img = `<img src="/${esc(src)}" alt="" width="${file.width}" height="${file.height}" loading="lazy" decoding="async" class="p:a i:0 w:100% h:100% of:sd" />`;

  return `
          <li class="fs:0">
            <a href="/${esc(file.path)}" data-path="${esc(file.path)}" data-kind="${file.kind}" data-title="${esc(label(file))}" data-meta="${esc(JSON.stringify([file.path, ...meta(file)]))}" data-src="/${esc(src)}" aria-label="${esc(label(file))}"${index === 0 ? ' aria-current="true"' : ""} class="d:b p:r w:20 h:20 @sm:w:24 @sm:h:24 p:1 br:xl bw:1 bc:rim bg:raised bs-o:key current:bc:fill current:os:s current:ow:3 current:oc:focus/40 ${PRESS} ${FOCUS}">
              <span class="d:b p:r w:100% h:100% o:h p:1 br:calc(0.4375rem) bg:well">
                <skullet-reveal loading data-src="/${esc(src)}" data-width="${file.width}" data-height="${file.height}" class="d:b w:100% h:100%"><span skullet-block class="d:b w:100% ar:1/1"></span><noscript>${img}</noscript></skullet-reveal>
                ${file.kind === "video" ? `<span aria-hidden="true" class="p:a b:1 r:1 d:f ai:c jc:c w:5 h:5 br:9999 bw:1 bc:rim bg:raised c:label">${play(9)}</span>` : ""}
              </span>
            </a>
          </li>`;
};

const page = ({ slug, title, description, list }) => {
  const first = list[0];
  const tabs = [{ slug: "", title: "All" }, ...categories]
    .map((item) => {
      const current = item.slug === slug;
      const art = item.slug ? (projectIcon(item.slug) ?? esc(item.title[0])) : GRID;
      return `<a href="/${item.slug ? `${item.slug}/` : ""}" aria-label="${esc(item.title)}" title="${esc(item.title)}"${current ? ' aria-current="page"' : ""} class="d:if ai:c jc:c w:9 h:9 br:lg bw:1 fs:sm fw:600 td:none us:none ${PRESS} ${FOCUS} ${current ? "bg:raised bs-o:key bc:rim c:label" : "bc:transparent c:hint o:70 h:o:100 h:c:label"}">${art}</a>`;
    })
    .join("\n          ");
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
  const fullTitle = slug ? `${title} / swipe` : "swipe";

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
    <div class="mx:auto max-w:280 px:4 pt:6 pb:16 @sm:px:8 @sm:pt:10">
      <div class="d:f fw:w ai:c jc:sb g:3">
        <nav aria-label="Breadcrumb">
          <ol class="d:f fw:w ai:c g:2 m:0 p:0 lst:none fs:sm ff:m">${breadcrumb}</ol>
        </nav>
        <nav aria-label="Categories" class="d:f p:1 g:1 br:xl bg:well bs-o:sunk ox:auto max-w:100%">
          ${tabs}
        </nav>
      </div>

      <main class="mt:5">
        <section aria-label="Selected file" class="p:2 br:xxl bw:1 bc:line bg:raised bs-o:pop">
          <div data-stage class="p:r h:88 @sm:h:120 @lg:h:140 o:h br:xl bg:well bs-o:sunk us:none">
            <div data-stage-media class="p:a i:0 d:f ai:c jc:c p:3 @sm:p:5">
              <img src="/${esc(first.thumb ?? first.path)}" alt="${esc(label(first))}" width="${first.width}" height="${first.height}" fetchpriority="high" class="d:b max-w:100% max-h:100% w:auto h:auto of:sd br:md" />
            </div>
            <div data-play-wrap class="p:a l:50% t:50% ml:-8 mt:-8"${first.kind === "video" ? "" : " hidden"}>
              <button type="button" data-play aria-label="Play" class="pe:auto ${ROUND} w:16 h:16">${play(22)}</button>
            </div>
            <span data-count class="p:a t:3 l:3 px:2 h:6 d:f ai:c br:9999 bw:1 bc:rim bg:raised fs:xs ff:m c:hint pe:none">1 / ${list.length}</span>
            <button type="button" data-prev aria-label="Previous file" aria-keyshortcuts="ArrowLeft" class="p:a l:2 t:50% mt:-6 ${ROUND} w:12 h:12 @sm:l:4">${PREV}</button>
            <button type="button" data-next aria-label="Next file" aria-keyshortcuts="ArrowRight" class="p:a r:2 t:50% mt:-6 ${ROUND} w:12 h:12 @sm:r:4">${NEXT}</button>
          </div>
          <div class="d:f fw:w ai:c g:2 px:2 pt:3 pb:1">
            <div class="f:1 min-w:48">
              <h2 data-title class="m:0 fs:md fw:600 c:label">${esc(label(first))}</h2>
              <p data-meta class="d:f fw:w cg:3 m:0 fs:xs ff:m c:hint">${facts([first.path, ...meta(first)])}</p>
            </div>
            <div class="d:f g:2 w:100% @sm:w:auto">
              <button type="button" data-copy aria-label="Copy link" title="Copy link" class="${SECONDARY} w:9 h:9 br:lg"><span data-copy-idle>${LINK}</span><span data-copy-done hidden>${CHECK_ICON}</span></button>
              <a data-open href="/${esc(first.path)}" target="_blank" rel="noopener" aria-label="Open full size" title="Open full size" class="${SECONDARY} w:9 h:9 br:lg">${MAXIMIZE}</a>
              <a data-download href="/${esc(first.path)}" download class="f:1 @sm:f:none ${PRIMARY} ${TEXT_KEY}">${DOWNLOAD}Download</a>
            </div>
          </div>
        </section>

        <nav aria-label="Files">
          <ul role="list" data-strip class="d:f g:3 m:0 mt:2 mx:-2 p:2 pb:4 lst:none ox:auto">${list.map(thumb).join("")}
          </ul>
        </nav>
      </main>

      <footer class="mt:8 fs:xs c:hint">
        <a href="/files.json" class="c:hint h:c:accent br:sm ${FOCUS}">files.json</a>
      </footer>

    </div>
  </body>
</html>
`;
};

const all = categories.flatMap((category) => ordered(category.files));
write(
  join(ROOT, "index.html"),
  page({
    slug: "",
    title: "swipe",
    description: `Every file on swipe.renildo.dev in one place: ${files.length} images and videos I made for posts, free to link.`,
    list: all,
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
      list: ordered(category.files),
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
for (const category of categories) {
  const icon = join(HERE, "icons", `${category.slug}.svg`);
  if (existsSync(icon)) write(join(assets, "icons", `${category.slug}.svg`), readFileSync(icon));
}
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
