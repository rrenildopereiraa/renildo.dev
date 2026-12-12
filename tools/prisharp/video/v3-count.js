// Video 3: the count on the toolbar icon. The count is turned on in the
// popup's settings, where the switch turns on straight away. Then three
// more sites are opened, and the camera holds on the icon as its number
// changes. The numbers are the real ones the extension put on each tab's icon
// (window.siteBadges, read by record.cjs).
//
// Record with a narrower window, so the address bar and the icon fit in one
// close shot, and the sites in this order:
//   VIEWPORT=1000x748 node record.cjs <ext> v3-count.js https://stripe.com stripe.com <out> \
//     https://linear.app https://www.airbnb.com https://www.netflix.com
(() => {
  const { camera, path, span, out3, setCursor, ripple, inPop, at, drawWaves, drawGuides, $ } =
    window.stage;
  // the first is where the count is turned on, then one visit each
  const SITES = ["stripe.com", "linear.app", "airbnb.com", "netflix.com"];
  const ON = 2.7; // the switch is clicked
  const FIRST = 4.0; // the first visit starts
  const STEP = 2.3; // seconds per visit
  const DURATION = FIRST + (SITES.length - 1) * STEP + 0.8;

  const done = new Set();
  const once = (key, fn) => {
    if (done.has(key)) return false;
    done.add(key);
    fn();
    return true;
  };
  const ext = $("ext"),
    wrap = $("popwrap"),
    frame = $("frame"),
    site = $("site"),
    url = $("url"),
    browser = $("browser");

  // a 1000px window whose right edge stays where the popup hangs from
  browser.style.left = "510px";
  browser.style.width = "1000px";
  drawGuides();

  const style = document.createElement("style");
  style.textContent = `
		.ext { position: relative; margin-left: 0; }
		/* the address bar beside the icon, so both fit in a close shot */
		.url { margin-left: auto; max-width: 420px; }
		#count-badge {
			position: absolute; right: -5px; bottom: -3px;
			min-width: 17px; height: 15px; padding: 0 3px;
			display: grid; place-items: center;
			background: #2b44ff; color: #fff;
			font: 600 10.5px/1 "Geist Mono Variable", monospace;
			opacity: 0;
		}
		.url .sel { background: rgb(43 68 255 / 0.18); }
		.url .caret { display: inline-block; width: 1.5px; height: 17px; background: #2b44ff; margin-left: 1px; }
	`;
  document.head.append(style);

  const count = document.createElement("span");
  count.id = "count-badge";
  ext.append(count);

  const inFrame = (id) => frame.contentDocument?.getElementById(id);
  const E = () => at(ext),
    GEAR = () => inPop("#open-settings"),
    SWITCH = () => inPop("#count", 0.4, 0.5),
    URL = () => at(url, 0.3, 0.5);

  // cursor: [time, x, y] or [time, () => [x, y]]
  const keys = [
    [0, 1150, 820],
    [0.3, 1150, 820],
    [0.85, E],
    [1.3, E],
    [1.8, GEAR],
    [2.15, GEAR],
    [2.65, SWITCH],
    [3.05, SWITCH],
    [3.55, 930, 640],
  ];
  const clicks = [0.9, 1.85, ON, 3.6];
  for (let i = 1; i < SITES.length; i++) {
    const a = FIRST + (i - 1) * STEP;
    keys.push(
      [a + 0.3, URL],
      [a + 1.1, URL],
      [
        a + 1.6,
        () => {
          const [x, y] = URL();
          return [x + 40, y + 150];
        },
      ],
    );
    clicks.push(a + 0.35);
  }
  // the camera: wide on the popup while the count is turned on, then close
  // on the address bar and the icon
  const cam = [
    [0, 1, 1010, 570],
    [0.6, 1, 1010, 570],
    [1.7, 1.35, 1220, 470],
    [3.4, 1.35, 1220, 470],
    [4.4, 2.6, 1250, 330],
  ];

  const visit = (i) => FIRST + (i - 1) * STEP; // when visit i starts
  const typing = (i, t) => {
    const a = visit(i),
      host = SITES[i],
      n = Math.round(host.length * span(t, a + 0.45, a + 0.95));
    return { a, host, n };
  };

  window.seek = function (t) {
    const events = [];
    drawWaves(t * 0.12);
    camera(cam, t);
    const pos = path(keys, t);
    setCursor(
      pos,
      clicks.some((c) => t >= c - 0.03 && t < c + 0.09),
    );
    const last = [...clicks].reverse().find((c) => t >= c);
    ripple(pos[0], pos[1], t, last ?? -9);

    // open the popup on the first site
    if (
      t >= 0.9 &&
      once("open", () => {
        ext.classList.add("on");
        window.__want = SITES[0];
        frame.src = `src/popup/popup.html?tab=${SITES[0]}&count=off`;
      })
    )
      events.push([0.9, "click"], [0.9, "open"]);
    if (t >= 1.85 && once("gear", () => inFrame("open-settings")?.click()))
      events.push([1.85, "click"]);
    // the real switch: it asks for access, which the browser grants
    // without a question, and turns on
    if (t >= ON && once("switch", () => inFrame("count")?.click())) events.push([ON, "click"]);
    if (t >= 3.6 && once("close", () => {})) events.push([3.6, "click"]);

    const p = out3(span(t, 0.9, 1.2)) * (1 - span(t, 3.6, 3.8));
    wrap.style.opacity = String(p);
    wrap.style.transform = `translateY(${(1 - p) * -8}px) scale(${0.97 + 0.03 * p})`;
    ext.classList.toggle("on", p > 0);
    const doc = frame.contentDocument;
    if (doc?.body) frame.style.height = `${Math.min(doc.body.scrollHeight, 600)}px`;

    // which site is on screen, and the address bar
    let i = 0;
    for (let k = 1; k < SITES.length; k++) if (t >= visit(k) + 1.05) i = k;
    const next = SITES.findIndex((_, k) => k > 0 && t >= visit(k) && t < visit(k) + 1.05);
    if (next > 0) {
      const { a, host, n } = typing(next, t);
      if (t < a + 0.35) url.textContent = SITES[next - 1];
      else if (n === 0) url.innerHTML = `<span class="sel">${SITES[next - 1]}</span>`;
      else url.innerHTML = `${host.slice(0, n)}<span class="caret"></span>`;
      for (let c = 1; c <= host.length; c++) {
        const kt = a + 0.45 + ((c - 0.5) / host.length) * 0.5;
        if (t >= kt && once(`key${next}-${c}`, () => {})) events.push([kt, "key"]);
      }
      if (t >= a + 0.35 && once(`url${next}`, () => {})) events.push([a + 0.35, "click"]);
    } else url.textContent = SITES[i];
    for (let k = 1; k < SITES.length; k++) {
      const enter = visit(k) + 1.0;
      if (t >= enter && once(`enter${k}`, () => {})) events.push([enter, "key"]);
    }
    if (site.dataset.i !== String(i)) {
      site.dataset.i = String(i);
      site.src = window.siteShots[i];
    }
    const shown = i === 0 ? 1 : 0.3 + 0.7 * out3(span(t, visit(i) + 1.05, visit(i) + 1.4));
    site.style.opacity = String(shown);

    // the count: on once access is allowed, cleared while a page loads,
    // and back when the page has loaded
    const from = i === 0 ? ON + 0.25 : visit(i) + 1.55;
    const b = t >= ON ? out3(span(t, from, from + 0.2)) : 0;
    count.textContent = window.siteBadges?.[i] ?? "";
    count.style.opacity = String(b);
    count.style.transform = `scale(${0.6 + 0.4 * b})`;
    return events;
  };
  window.DURATION = DURATION;
})();
