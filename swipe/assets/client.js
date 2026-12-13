// The gallery's behaviour: skeletons while thumbnails load, filters, and the viewer.
// Every class this file adds is written out whole, so Stylecent finds it.

const SITE = "https://swipe.renildo.dev";
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

// --- Skeletons --------------------------------------------------------------
// Each thumbnail starts as a <skullet-reveal loading> around a block the size
// of the card, so skullet draws a skeleton there. The image is fetched as it
// nears the screen and shown once decoded, so it never paints in halves.

const thumbnail = (el) => {
  const img = new Image(Number(el.dataset.width), Number(el.dataset.height));
  img.alt = "";
  img.decoding = "async";
  img.className =
    el.dataset.fit === "whole" ? "p:a i:0 w:100% h:100% of:sd" : "p:a i:0 w:100% h:100% of:c";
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
      { rootMargin: "600px 0px" },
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

// --- Filters ----------------------------------------------------------------

// The type toggles share one raised key that slides under the pressed one,
// as the ToggleGroup in src/components/ui does.
const key = $("[data-key]");
let keyReady = false;
function slideKey() {
  const pressed = $("[data-types] [aria-pressed=true]");
  if (!pressed) return;
  Object.assign(key.style, {
    translate: `${pressed.offsetLeft}px ${pressed.offsetTop}px`,
    width: `${pressed.offsetWidth}px`,
    height: `${pressed.offsetHeight}px`,
  });
  key.classList.replace("o:0", "o:100");
  if (!keyReady) {
    keyReady = true;
    requestAnimationFrame(() =>
      key.classList.add("tp:a", "tdu:300", "ttf:out-quart", "@prm:tp:none"),
    );
  }
}
new ResizeObserver(slideKey).observe($("[data-types]"));

const cards = $$("[data-file]");
const typeButtons = $$("[data-type]");
const search = $("[data-search-input]");
const status = $("[data-status]");
const empty = $("[data-empty]");
const viewer = $("[data-viewer]");
const params = new URLSearchParams(location.search);
let type = ["image", "video"].includes(params.get("type")) ? params.get("type") : "all";
search.value = params.get("q") ?? "";

function filter() {
  const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
  let shown = 0;
  for (const card of cards) {
    const match =
      (type === "all" || card.dataset.kind === type) &&
      words.every((word) => card.dataset.search.includes(word));
    card.hidden = !match;
    if (match) shown++;
  }
  // A section, or a group in one, with nothing left in it goes too.
  for (const section of $$("[data-section]").reverse()) {
    section.hidden = !$$("[data-file]", section).some((card) => !card.hidden);
  }
  for (const button of typeButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.type === type));
  }
  slideKey();
  empty.hidden = shown > 0;
  status.textContent = shown === cards.length ? "" : `${shown} of ${cards.length}`;

  const next = new URLSearchParams();
  if (type !== "all") next.set("type", type);
  if (search.value) next.set("q", search.value);
  const query = next.toString();
  history.replaceState(
    history.state,
    "",
    `${location.pathname}${query ? `?${query}` : ""}${location.hash}`,
  );
}

for (const button of typeButtons) {
  button.addEventListener("click", () => {
    type = button.dataset.type;
    filter();
  });
}
search.addEventListener("input", filter);
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && document.activeElement !== search && !viewer.open) {
    event.preventDefault();
    search.focus();
  }
});
filter();

// --- Hover previews ---------------------------------------------------------
// A video card plays a small, silent clip while hovered: never the full file.

const canPreview = matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)");
for (const link of $$("a[data-clip]")) {
  let video = null;
  link.addEventListener("pointerenter", () => {
    if (!canPreview.matches || video) return;
    video = document.createElement("video");
    Object.assign(video, { src: link.dataset.clip, muted: true, loop: true, playsInline: true });
    video.className = "p:a i:0 w:100% h:100% of:c o:0 tp:o tdu:200";
    video.addEventListener("playing", () => video?.classList.replace("o:0", "o:100"), {
      once: true,
    });
    link.firstElementChild.append(video);
    video.play().catch(() => {});
  });
  link.addEventListener("pointerleave", () => {
    video?.remove();
    video = null;
  });
}

// --- Viewer -----------------------------------------------------------------

const media = $("[data-viewer-media]");
const title = $("[data-viewer-title]");
const meta = $("[data-viewer-meta]");
const copy = $("[data-copy]");
const download = $("[data-download]");
let current = -1;

const visibleLinks = () => cards.filter((card) => !card.hidden).map((card) => $("a", card));

function show(link) {
  const links = visibleLinks();
  current = links.indexOf(link);
  const { path, kind } = link.dataset;

  let el;
  if (kind === "video") {
    el = document.createElement("video");
    Object.assign(el, {
      src: `/${path}`,
      controls: true,
      autoplay: true,
      muted: true,
      loop: true,
      playsInline: true,
    });
    if (link.dataset.thumb) el.poster = link.dataset.thumb;
  } else {
    el = document.createElement("img");
    el.src = `/${path}`;
    el.alt = link.dataset.title;
    el.decoding = "async";
  }
  el.className = "d:b max-w:100% max-h:100% of:sd br:xl bw:1 bc:line bs-o:pop";
  media.replaceChildren(el);

  title.textContent = link.dataset.title;
  meta.textContent = `${path} · ${link.dataset.meta}`;
  download.href = `/${path}`;
  copy.textContent = "Copy link";
  $("[data-prev]").hidden = links.length < 2;
  $("[data-next]").hidden = links.length < 2;

  history.replaceState(history.state, "", `${location.pathname}${location.search}#${path}`);
  if (!viewer.open) viewer.showModal();
}

function step(by) {
  const links = visibleLinks();
  if (links.length) show(links[(current + by + links.length) % links.length]);
}

document.addEventListener("click", (event) => {
  const link = event.target.closest?.("a[data-path]");
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  show(link);
});
$("[data-prev]").addEventListener("click", () => step(-1));
$("[data-next]").addEventListener("click", () => step(1));
$("[data-close]").addEventListener("click", () => viewer.close());
viewer.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") step(-1);
  if (event.key === "ArrowRight") step(1);
});
viewer.addEventListener("close", () => {
  media.replaceChildren();
  history.replaceState(history.state, "", `${location.pathname}${location.search}`);
  visibleLinks()[current]?.focus();
});
copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(`${SITE}${download.getAttribute("href")}`);
    copy.textContent = "Copied";
  } catch {
    copy.textContent = "Couldn't copy";
  }
});

// A link to #<path> opens that file.
const hashPath = decodeURIComponent(location.hash.slice(1));
const linked = hashPath && $(`a[data-path="${CSS.escape(hashPath)}"]`);
if (linked) {
  if (linked.closest("[data-file]").hidden) {
    type = "all";
    search.value = "";
    filter();
  }
  show(linked);
}
