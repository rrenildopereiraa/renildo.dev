// records src/<scene> with the page's clock slowed SLOW times, so each 3x screenshot lands a few ms of scene time apart
const { chromium } = require("playwright");
const fs = require("fs");
const [file, dir, size, script] = process.argv.slice(2);
const SLOW = 10;
const steps = JSON.parse(fs.readFileSync(script, "utf8"));
const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
// steps to a timeline in scene seconds
const keys = [];
let at = 0,
  x = steps[0].x,
  y = steps[0].y;
for (const s of steps) {
  if (s.move) {
    keys.push({ t0: at, t1: at + s.move, x0: x, y0: y, x1: s.x, y1: s.y });
    at += s.move;
    x = s.x;
    y = s.y;
  } else if (s.x !== undefined) {
    keys.push({ t0: at, t1: at, x0: s.x, y0: s.y, x1: s.x, y1: s.y });
    x = s.x;
    y = s.y;
  }
  if (s.down) keys.push({ t0: at, down: true });
  if (s.up) keys.push({ t0: at, up: true });
  if (s.wait) at += s.wait;
}
const end = at;
function pose(t) {
  let px = steps[0].x,
    py = steps[0].y,
    down = false;
  for (const k of keys) {
    if (k.t0 > t) break;
    if (k.down) down = true;
    else if (k.up) down = false;
    else {
      const q = k.t1 > k.t0 ? ease(Math.min((t - k.t0) / (k.t1 - k.t0), 1)) : 1;
      px = k.x0 + (k.x1 - k.x0) * q;
      py = k.y0 + (k.y1 - k.y0) * q;
    }
  }
  return { x: px, y: py, down };
}
void (async () => {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: +size, height: +size }, deviceScaleFactor: 3 });
  await p.addInitScript((s) => {
    window.SLOW = s;
  }, SLOW);
  await p.goto("file://" + process.cwd() + "/scenes/" + file);
  await p.evaluate(() => document.fonts.ready);
  const cdp = await p.context().newCDPSession(p);
  await cdp.send("Animation.enable");
  await cdp.send("Animation.setPlaybackRate", { playbackRate: 1 / SLOW });
  const frames = [];
  let down = false;
  await p.mouse.move(steps[0].x, steps[0].y);
  const t0 = Date.now();
  const scene = () => (Date.now() - t0) / 1000 / SLOW;
  while (scene() < end) {
    const c = pose(scene());
    await p.mouse.move(c.x, c.y);
    if (c.down && !down) await p.mouse.down();
    if (!c.down && down) await p.mouse.up();
    down = c.down;
    const a = scene();
    const buf = await p.screenshot();
    const t = (a + scene()) / 2;
    const name = `${String(frames.length).padStart(5, "0")}.png`;
    fs.writeFileSync(`${dir}/${name}`, buf);
    frames.push({ name, t, ...pose(t) });
  }
  fs.writeFileSync(`${dir}/track.json`, JSON.stringify({ frames }));
  await b.close();
  console.log(frames.length, "frames for", end.toFixed(1), "s");
})();
