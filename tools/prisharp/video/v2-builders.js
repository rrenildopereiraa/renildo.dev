// Video 2: AI builders. The popup opens on a site made with v0, then Lovable,
// then Bolt. The camera comes in once, slowly, and holds on the popup.
(() => {
  const { camera, path, span, out3, setCursor, ripple, inPop, at, drawWaves, $ } = window.stage;
  // one entry per site, in the order record.cjs is given their addresses
  const SITES = [
    { host: "v0-mono-six.vercel.app", builder: "v0" },
    { host: "bold-graphic-wedding.lovable.app", builder: "Lovable" },
    { host: "crust-never-sleeps.bolt.host", builder: "Bolt" },
  ];
  const STEP = 4.2; // seconds per site
  const DURATION = SITES.length * STEP + 0.4;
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
    url = $("url");

  // the builder's row in the list, found by its name
  const row = (name) => () => {
    const d = frame.contentDocument;
    const li = d && [...d.querySelectorAll("#list li")].find((l) => l.textContent.includes(name));
    if (!li) return [1330, 420];
    li.dataset.row = name;
    return inPop(`[data-row="${name}"]`, 0.3, 0.5);
  };
  const E = () => at(ext);

  const keys = [[0, 1160, 900]];
  const cam = [[0, 1, 830, 570]];
  const opens = [];
  SITES.forEach(({ builder }, i) => {
    const a = i * STEP;
    const R = row(builder);
    opens.push(a + 0.85);
    keys.push([a + 0.75, E], [a + 0.95, E], [a + 1.9, R], [a + 3.3, R]);
    keys.push([a + 3.9, () => [E()[0] - 260, E()[1] + 420]]);
  });
  // one slow push-in after the first popup opens, then held: the camera
  // moves once, and only the popup changes from site to site
  cam.push([1.3, 1, 830, 570], [3.0, 1.25, 1100, 520]);

  window.seek = function (t) {
    const events = [];
    drawWaves(t * 0.12);
    camera(cam, t);
    const pos = path(keys, t);
    const down = opens.some((c) => t >= c - 0.03 && t < c + 0.09);
    setCursor(pos, down);
    const last = [...opens].reverse().find((c) => t >= c);
    ripple(pos[0], pos[1], t, last ?? -9);

    const i = Math.min(SITES.length - 1, Math.floor(t / STEP));
    const a = i * STEP;
    // the site: a quick fade between them
    if (site.dataset.i !== String(i)) {
      site.dataset.i = String(i);
      site.src = window.siteShots[i];
      url.textContent = SITES[i].host;
    }
    site.style.opacity = String(i === 0 ? 1 : 0.35 + 0.65 * out3(span(t, a, a + 0.3)));

    // open the popup on this site
    if (
      t >= a + 0.85 &&
      once(`open${i}`, () => {
        ext.classList.add("on");
        window.__want = SITES[i].host;
        frame.src = `src/popup/popup.html?tab=${SITES[i].host}`;
      })
    )
      events.push([a + 0.85, "click"], [a + 0.85, "open"]);
    const o =
      out3(span(t, a + 0.85, a + 1.15)) *
      (i === SITES.length - 1 ? 1 : 1 - span(t, a + 3.75, a + 4.0));
    wrap.style.opacity = String(o);
    wrap.style.transform = `translateY(${(1 - o) * -8}px) scale(${0.97 + 0.03 * o})`;
    if (o === 0) ext.classList.remove("on");
    const doc = frame.contentDocument;
    if (doc?.body) frame.style.height = `${Math.min(doc.body.scrollHeight, 600)}px`;
    return events;
  };
  window.DURATION = DURATION;
})();
