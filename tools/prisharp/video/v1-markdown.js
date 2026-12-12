// Video 1: Copy as Markdown. Open the popup on nextjs.org, copy the list,
// paste it into a README and see it rendered.
(() => {
  const { camera, path, span, out3, setCursor, ripple, inPop, at, drawWaves, $ } = window.stage;
  const DURATION = 13;
  const done = new Set();
  const once = (key, fn) => {
    if (!done.has(key)) {
      done.add(key);
      fn();
      return true;
    }
    return false;
  };
  let md = "";
  const ext = $("ext"),
    wrap = $("popwrap"),
    frame = $("frame"),
    editor = $("editor"),
    area = $("area"),
    caret = $("caret"),
    keys = $("keys");

  // where the cursor goes: live targets, so they follow the camera
  const E = () => at(ext),
    COPY = () => inPop("#copy", 0.35, 0.5),
    A = () => at(area, 0.06, 0.08),
    TP = () => at($("tp"));
  const keysNow = [
    [0, 1160, 940],
    [0.5, 1160, 940],
    [1.35, E],
    [2.7, E],
    [3.45, COPY],
    [4.7, COPY],
    [5.45, A],
    [
      7.3,
      () => {
        const a = A();
        return [a[0] + 60, a[1] + 140];
      },
    ],
    [8.15, TP],
    [9.4, TP],
    [
      10.4,
      () => {
        const p = TP();
        return [p[0] - 300, p[1] + 220];
      },
    ],
  ];
  const CAM = [
    [0, 1, 830, 570],
    [1.55, 1, 830, 570],
    [2.5, 1.38, 1230, 588],
    [3.9, 1.38, 1230, 588],
    [4.6, 1.32, 740, 600],
    [10.4, 1.32, 740, 600],
    [11.6, 1, 830, 570],
  ];
  const clicks = [
    [1.45, "ext"],
    [3.5, "copy"],
    [5.55, "area"],
    [8.25, "preview"],
  ];

  window.seek = function (t) {
    const events = [];
    drawWaves(t * 0.12);
    const zoom = camera(CAM, t);
    void zoom;
    const pos = path(keysNow, t);
    const down = clicks.some(([c]) => t >= c - 0.03 && t < c + 0.09);
    setCursor(pos, down);
    const last = [...clicks].reverse().find(([c]) => t >= c);
    ripple(pos[0], pos[1], t, last ? last[0] : -9);

    // open the popup
    if (
      t >= 1.45 &&
      once("open", () => {
        ext.classList.add("on");
        frame.src = "src/popup/popup.html?tab=nextjs.org";
      })
    )
      events.push([1.45, "click"]);
    const o = out3(span(t, 1.45, 1.75));
    wrap.style.opacity = String(o);
    wrap.style.transform = `translateY(${(1 - o) * -8}px) scale(${0.97 + 0.03 * o})`;
    const doc = frame.contentDocument;
    if (doc?.body) {
      const h = doc.body.scrollHeight;
      frame.style.height = `${h}px`;
    }

    // copy the list, for real
    if (
      t >= 3.5 &&
      once("copy", () => {
        Object.defineProperty(frame.contentWindow.navigator.clipboard, "writeText", {
          value: async (x) => {
            window.__copied = x;
          },
        });
        doc.querySelector("#copy").click();
      })
    )
      events.push([3.5, "click"]);
    const cap = doc?.querySelector("#copy [data-caption]");
    if (cap && done.has("copy")) cap.textContent = t < 5.2 ? "Copied" : "Copy the list";

    // the README
    const e = out3(span(t, 4.4, 4.95));
    editor.style.opacity = String(e);
    editor.style.transform = `translateY(${(1 - e) * 36}px)`;
    if (t >= 5.55 && once("area", () => {})) events.push([5.55, "click"]);
    caret.style.opacity =
      t >= 5.55 && t < 8.25 && Math.floor((t - 5.55) * 2.2) % 2 === 0 ? "1" : "0";
    const k = span(t, 6.1, 6.25) * (1 - span(t, 7.1, 7.35));
    keys.style.opacity = String(k);
    keys.style.transform = `translateX(-50%) translateY(${(1 - k) * 10}px)`;
    const kb = keys.querySelectorAll("kbd");
    kb[0].style.transform = t >= 6.35 && t < 7.0 ? "translateY(2px)" : "none";
    kb[1].style.transform = t >= 6.55 && t < 6.75 ? "translateY(2px)" : "none";
    if (t >= 6.35 && once("cmd", () => {})) events.push([6.35, "key"]);
    if (
      t >= 6.55 &&
      once("paste", () => {
        area.textContent = md;
        area.append(caret);
      })
    )
      events.push([6.55, "key"]);

    // preview
    if (
      t >= 8.25 &&
      once("preview", () => {
        $("tw").classList.remove("on");
        $("tp").classList.add("on");
        area.style.display = "none";
        $("prev").style.display = "block";
      })
    )
      events.push([8.25, "click"]);
    return events;
  };
  window.setMarkdown = (text) => {
    md = text;
    // a small renderer for the lines Prisharp writes
    const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const lines = text.split("\n");
    const head = esc(lines[0]).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
    const items = lines
      .filter((l) => l.startsWith("- "))
      .map((l) => {
        const m = l.match(/^- (.+?): \[(.+?)\]\((.+?)\)(?: (.+))?$/);
        return m
          ? `<li>${esc(m[1])}: <a href="${m[3]}">${esc(m[2])}</a>${m[4] ? ` <code>${esc(m[4])}</code>` : ""}</li>`
          : `<li>${esc(l.slice(2))}</li>`;
      });
    $("prev").innerHTML = `<p>${head}</p><ul>${items.join("")}</ul>`;
  };
  window.DURATION = DURATION;
})();
