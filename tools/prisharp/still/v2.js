const MARK = `<svg viewBox="0 0 40 48" aria-hidden="true"><g fill="#8394ff"><path d="m0 14.5264v18.9473l17.8947-12.2437v-18.94741z"/><path d="m40 14.5263v18.9474l-17.8947-12.2438v-18.94737z"/></g><g fill="#8394ff" opacity=".6"><path d="m0 33.4737v-18.9474l17.8947 12.2438v18.9474z"/><path d="m40 33.4737v-18.9474l-17.8947 12.2438v18.9474z"/></g></svg>`;
document.querySelectorAll("[data-mark]").forEach((el) => (el.outerHTML = MARK));
const ns = "http://www.w3.org/2000/svg";
// the frame's size, so the same lines and guides fit any layout
const W = document.body.offsetWidth,
  H = document.body.offsetHeight;
const layer = (z) => {
  const s = document.createElementNS(ns, "svg");
  s.setAttribute("class", "layer");
  s.style.zIndex = z;
  document.body.prepend(s);
  return s;
};

// flowing lines, behind everything
const waves = layer(0);
const [x0, spread, flip] = (document.body.dataset.waves || "1100,420,0").split(",").map(Number);
let out = "";
for (let i = 0; i < 80; i++) {
  const t = i / 79;
  let d = "";
  for (let y = -40; y <= H + 40; y += 20) {
    const p = flip ? 1 - y / H : y / H;
    const x = x0 + spread * t * 0.6 + Math.sin(p * 3.1 + t * 1.7) * 120 * (0.6 + t) + p * 140;
    d += (y === -40 ? "M" : "L") + x.toFixed(1) + " " + y;
  }
  const strong = i === 20 || i === 58;
  out += `<path d="${d}" fill="none" stroke="#2b44ff" stroke-width="${strong ? 2.5 : 1}" opacity="${strong ? 0.75 : 0.06 + 0.2 * Math.sin(Math.PI * t)}"/>`;
}
waves.innerHTML = out;

// layout guides: dashed lines through each shot's edges, with ticks at the corners
const guides = layer(1);
let g = "";
document.querySelectorAll("[data-guide]").forEach((el) => {
  const r = el.getBoundingClientRect();
  for (const x of [r.left - 0.5, r.right + 0.5])
    g += `<line x1="${x}" y1="0" x2="${x}" y2="${H}"/>`;
  for (const y of [r.top - 0.5, r.bottom + 0.5])
    g += `<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`;
  for (const x of [r.left, r.right])
    for (const y of [r.top, r.bottom])
      g += `<path d="M${x - 8} ${y}h16M${x} ${y - 8}v16" stroke-dasharray="none" stroke="#2b44ff" opacity="1"/>`;
});
guides.innerHTML = `<g stroke="#9aa1b2" stroke-width="1" stroke-dasharray="4 6" opacity=".55">${g}</g>`;
