// The gallery's behaviour: skeletons while thumbnails load, and the stage, which
// shows one file at a time with prev and next keys and a strip to pick from.
// Every class this file adds is written out whole, so Stylecent finds it.

const SITE = "https://swipe.renildo.dev";
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

// --- Skeletons --------------------------------------------------------------
// Each thumbnail starts as a <skullet-reveal loading> around a block the size
// of its tile, so skullet draws a skeleton there. The image is fetched as it
// nears the screen and shown once decoded, so it never paints in halves.

const thumbnail = (el) => {
  const img = new Image(Number(el.dataset.width), Number(el.dataset.height));
  img.alt = "";
  img.decoding = "async";
  img.className = "p:a i:0 w:100% h:100% of:sd";
  img.src = el.dataset.src;
  return img;
};

import("./skullet-element.mjs").then(
  () => {
    const reveal = (el) => {
      const img = thumbnail(el);
      const done = () => el.show(img);
      img.decode().then(done, done);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          io.unobserve(entry.target);
          reveal(entry.target);
        }
      },
      { rootMargin: "0px 600px" },
    );
    for (const el of $$("skullet-reveal[data-src]")) io.observe(el);
  },
  // Without skullet, the thumbnails still show: plain lazy images, no skeleton.
  () => {
    for (const el of $$("skullet-reveal[data-src]")) {
      const img = thumbnail(el);
      img.loading = "lazy";
      el.removeAttribute("loading");
      el.replaceChildren(img);
    }
  },
);

// --- Stage ------------------------------------------------------------------

const links = $$("[data-strip] a[data-path]");
const stage = $("[data-stage]");
const media = $("[data-stage-media]");
const play = $("[data-play]");
const playWrap = $("[data-play-wrap]");
const title = $("[data-title]");
const meta = $("[data-meta]");
const counter = $("[data-count]");
const copy = $("[data-copy]");
const open = $("[data-open]");
const download = $("[data-download]");
const MEDIA = "d:b max-w:100% max-h:100% w:auto h:auto of:sd br:md";
let current = 0;

// The thumbnail shows at once; the original replaces it once it has decoded,
// unless another file was picked in the meantime.
function picture(link) {
  const small = new Image();
  small.src = link.dataset.src;
  small.alt = link.dataset.title;
  small.className = MEDIA;
  media.replaceChildren(small);

  if (link.dataset.kind === "video" || link.dataset.src === `/${link.dataset.path}`) return;
  const full = new Image();
  full.src = `/${link.dataset.path}`;
  full.alt = link.dataset.title;
  full.className = MEDIA;
  full.decode().then(
    () => links[current] === link && media.replaceChildren(full),
    () => {},
  );
}

// Fetch the neighbours' originals early, so stepping feels instant.
function preload(index) {
  for (const by of [1, -1]) {
    const link = links[(index + by + links.length) % links.length];
    if (link.dataset.kind !== "video") new Image().src = `/${link.dataset.path}`;
  }
}

function show(index, { focus = false } = {}) {
  current = (index + links.length) % links.length;
  const link = links[current];
  const { path, kind } = link.dataset;

  for (const other of links) other.removeAttribute("aria-current");
  link.setAttribute("aria-current", "true");
  link.scrollIntoView({ block: "nearest", inline: "nearest" });
  if (focus) link.focus({ preventScroll: true });

  picture(link);
  playWrap.hidden = kind !== "video";
  title.textContent = link.dataset.title;
  meta.replaceChildren(
    ...JSON.parse(link.dataset.meta).map((fact) => {
      const span = document.createElement("span");
      span.className = "ws:nw";
      span.textContent = fact;
      return span;
    }),
  );
  counter.textContent = `${current + 1} / ${links.length}`;
  open.href = `/${path}`;
  download.href = `/${path}`;
  copied(false);

  history.replaceState(history.state, "", `${location.pathname}${location.search}#${path}`);
  preload(current);
}

play.addEventListener("click", () => {
  const link = links[current];
  const video = document.createElement("video");
  Object.assign(video, {
    src: `/${link.dataset.path}`,
    poster: link.dataset.src,
    controls: true,
    autoplay: true,
    playsInline: true,
  });
  video.className = MEDIA;
  media.replaceChildren(video);
  playWrap.hidden = true;
  video.focus();
});

$("[data-prev]").addEventListener("click", () => show(current - 1));
$("[data-next]").addEventListener("click", () => show(current + 1));

// The strip's links put their file on the stage; a modified click still opens
// the raw file, as a link would.
for (const [index, link] of links.entries()) {
  link.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(index);
  });
}

// Arrow keys step through the files, unless a video has the keys. Focus in the
// strip moves along with the selection.
document.addEventListener("keydown", (event) => {
  if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
  if (event.target.closest?.("video")) return;
  const by = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (!by) return;
  event.preventDefault();
  show(current + by, { focus: links.includes(document.activeElement) });
});

// A horizontal swipe on the stage steps too, on touch screens.
let start = null;
stage.addEventListener("pointerdown", (event) => {
  if (event.pointerType !== "mouse") start = { x: event.clientX, y: event.clientY };
});
stage.addEventListener("pointerup", (event) => {
  if (!start) return;
  const dx = event.clientX - start.x;
  const dy = event.clientY - start.y;
  start = null;
  if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) show(current + (dx < 0 ? 1 : -1));
});
stage.addEventListener("pointercancel", () => (start = null));

// Copy link is an icon: a check replaces it for a moment once the link is copied.
const idle = $("[data-copy-idle]");
const done = $("[data-copy-done]");
let reset;
function copied(ok, label = ok ? "Copied" : "Copy link") {
  clearTimeout(reset);
  idle.hidden = ok;
  done.hidden = !ok;
  copy.setAttribute("aria-label", label);
  copy.title = label;
  if (ok) reset = setTimeout(() => copied(false), 1600);
}

copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(`${SITE}/${links[current].dataset.path}`);
    copied(true);
  } catch {
    copied(false, "Couldn't copy");
  }
});

// A link to #<path> opens on that file.
const hashPath = decodeURIComponent(location.hash.slice(1));
const linked = links.findIndex((link) => link.dataset.path === hashPath);
show(Math.max(linked, 0));
