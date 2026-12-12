// The video stage: decor, a cursor, and seek(t), which sets every visual from
// the time alone. Actions that change the real popup run once, when t passes
// them, and are recorded so the sound can be laid at the same moments.
const MARK = `<svg viewBox="0 0 40 48" aria-hidden="true"><g fill="#8394ff"><path d="m0 14.5264v18.9473l17.8947-12.2437v-18.94741z"/><path d="m40 14.5263v18.9474l-17.8947-12.2438v-18.94737z"/></g><g fill="#8394ff" opacity=".6"><path d="m0 33.4737v-18.9474l17.8947 12.2438v18.9474z"/><path d="m40 33.4737v-18.9474l-17.8947 12.2438v18.9474z"/></g></svg>`;
document.querySelectorAll("[data-mark]").forEach((el) => (el.outerHTML = MARK));
const W = 1920,
  H = 1080,
  ns = "http://www.w3.org/2000/svg";
const layer = (z) => {
  const s = document.createElementNS(ns, "svg");
  s.setAttribute("class", "layer");
  s.setAttribute("viewBox", `0 0 ${W} ${H}`);
  s.style.zIndex = z;
  document.body.prepend(s);
  return s;
};

const waves = layer(0);
function drawWaves(phase) {
  let out = "";
  for (let i = 0; i < 80; i++) {
    const t = i / 79;
    let d = "";
    for (let y = -40; y <= H + 40; y += 24) {
      const p = y / H;
      const x =
        1380 + 520 * t * 0.6 + Math.sin(p * 3.1 + t * 1.7 + phase) * 140 * (0.6 + t) + p * 160;
      d += (y === -40 ? "M" : "L") + x.toFixed(1) + " " + y;
    }
    const strong = i === 20 || i === 58;
    out += `<path d="${d}" fill="none" stroke="#2b44ff" stroke-width="${strong ? 3 : 1.2}" opacity="${strong ? 0.75 : 0.06 + 0.2 * Math.sin(Math.PI * t)}"/>`;
  }
  waves.innerHTML = out;
}
const guides = document.createElementNS(ns, "svg");
guides.setAttribute("class", "layer");
guides.setAttribute("viewBox", `0 0 ${W} ${H}`);
guides.style.zIndex = 1;
function drawGuides() {
  let g = "";
  document.getElementById("cam").prepend(guides);
  document.querySelectorAll("[data-guide]").forEach((el) => {
    const r = {
      left: el.offsetLeft,
      top: el.offsetTop,
      right: el.offsetLeft + el.offsetWidth,
      bottom: el.offsetTop + el.offsetHeight,
    };
    for (const x of [r.left - 0.5, r.right + 0.5])
      g += `<line x1="${x}" y1="0" x2="${x}" y2="${H}"/>`;
    for (const y of [r.top - 0.5, r.bottom + 0.5])
      g += `<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`;
    for (const x of [r.left, r.right])
      for (const y of [r.top, r.bottom])
        g += `<path d="M${x - 9} ${y}h18M${x} ${y - 9}v18" stroke-dasharray="none" stroke="#2b44ff" opacity="1"/>`;
  });
  guides.innerHTML = `<g stroke="#9aa1b2" stroke-width="1" stroke-dasharray="4 6" opacity=".55">${g}</g>`;
}

// easing and keyframes
const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const out3 = (x) => 1 - Math.pow(1 - x, 3);
const clamp = (x) => Math.max(0, Math.min(1, x));
const span = (t, a, b) => clamp((t - a) / (b - a));
function path(keys, t) {
  // keys: [time, x, y]
  const first = keys[0],
    lastK = keys.at(-1);
  if (t <= first[0]) return typeof first[1] === "function" ? first[1]() : first.slice(1);
  for (let i = 1; i < keys.length; i++) {
    const live = (k) => (typeof k[1] === "function" ? [k[0], ...k[1]()] : k);
    const [t1, x1, y1] = live(keys[i]),
      [t0, x0, y0] = live(keys[i - 1]);
    if (t <= t1) {
      const k = ease(span(t, t0, t1));
      return [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k];
    }
  }
  return typeof lastK[1] === "function" ? lastK[1]() : lastK.slice(1);
}
// the camera: [time, scale, centre x, centre y], the centre in untransformed stage pixels
function camera(keys, t) {
  let k = keys[0].slice(1);
  for (let i = 1; i < keys.length; i++) {
    const [t0, ...a] = keys[i - 1],
      [t1, ...b] = keys[i];
    if (t >= t1) {
      k = b;
      continue;
    }
    if (t > t0) {
      const e = ease(span(t, t0, t1));
      k = a.map((v, j) => v + (b[j] - v) * e);
    }
    break;
  }
  const [s, cx, cy] = k;
  document.getElementById("cam").style.transform =
    `translate(${960 - cx * s}px, ${540 - cy * s}px) scale(${s})`;
  return s;
}
const $ = (id) => document.getElementById(id);
const cursor = $("cursor"),
  ring = $("ring");
function setCursor([x, y], down) {
  cursor.style.transform = `translate(${x - 4}px, ${y - 3}px)`;
  cursor.querySelector("svg").style.transform = down ? "scale(.86)" : "none";
}
function ripple(x, y, t, at) {
  const k = span(t, at, at + 0.45);
  ring.style.left = `${x}px`;
  ring.style.top = `${y}px`;
  ring.style.opacity = k > 0 && k < 1 ? String(0.5 * (1 - k)) : "0";
  ring.style.transform = `scale(${0.5 + k * 0.8})`;
}
// the centre of an element inside the popup, in stage coordinates
function inPop(sel, fx = 0.5, fy = 0.5) {
  const f = $("frame"),
    d = f.contentDocument,
    el = d && d.querySelector(sel);
  if (!el) return [1300, 500];
  const r = el.getBoundingClientRect(),
    w = $("popwrap").getBoundingClientRect();
  const k = w.width / 354;
  return [w.left + k * (1 + r.left + r.width * fx), w.top + k * (1 + r.top + r.height * fy)];
}
function at(el, fx = 0.5, fy = 0.5) {
  const r = el.getBoundingClientRect();
  return [r.left + r.width * fx, r.top + r.height * fy];
}

window.stage = {
  camera,
  path,
  span,
  ease,
  out3,
  clamp,
  setCursor,
  ripple,
  inPop,
  at,
  drawWaves,
  drawGuides,
  $,
};
drawWaves(0);
drawGuides();
