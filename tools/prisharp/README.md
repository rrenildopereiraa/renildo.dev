# Prisharp media tools

The scripts that make Prisharp's images and videos for posts. Every image and
video shows the real extension, running in Chromium on a real site.

The rules the owner set:

- A real screenshot of the extension. Only the cursor, keys and simple stand-ins
  (like the README editor in video 1) are drawn over it.
- No headings, paragraphs or logo in the frame. The post text does the
  explaining.
- Paper background `#f3f4f7`, the flowing blue lines from
  `apps/web/public/og.png` in the Prisharp repo, and dashed guides through each window's edges with
  small blue crosses at the corners.
- Sound: only the **Trackpad** click, on what's clicked or typed. No music, no
  notes, no echo.
- Show the owner every image, video and post before anything is published.

Everything runs with the Chromium and Playwright already in the cloud
environment, from this repo's root. `<prisharp>` is a checkout of
[rrenildopereiraa/prisharp.com](https://github.com/rrenildopereiraa/prisharp.com), the
extension the scripts drive. `<work>` is any empty folder outside both repos.

## 1. An extension copy to drive

```sh
tools/prisharp/prepare.sh <prisharp> <work>/ext
```

This copies `<prisharp>/apps/extension` with two changes for recording only. It can read
any page without a click, and its popup reads the tab named in `?tab=<host>`
instead of its own. The recorder's stage files go in with it.

## 2. A teardown: a site and what it's built with

```sh
cp tools/prisharp/still/{teardown.html,v2.css,v2.js} <prisharp>/apps/extension/assets/fonts/*.woff2 <work>/
node tools/prisharp/still/capture.cjs <work>/ext <work> https://tldraw.dev/ https://dragdropmath.com/
node tools/prisharp/still/render.cjs <work> tldraw.dev dragdropmath.com
```

- `capture.cjs` opens each site, then the real popup on it. It saves
  `<n>-page.png` and `<n>-pop.png`, and prints how many technologies it found.
- `render.cjs` lays each pair out at 3200×1800, the site in a browser window
  with the popup on its right, as `teardown-<host>.png`.
- To pick sites, `node tools/prisharp/scan.cjs <work>/ext <url>...` prints what
  Prisharp finds on each. Today's Hacker News and Show HN are a good source.

Bluesky refuses images over about 1 MB, so publish a JPEG:
`ffmpeg -i teardown-x.png -q:v 3 teardown-x.jpg`.

## 3. Chrome Web Store screenshots

```sh
cp tools/prisharp/store/store.html tools/prisharp/still/{v2.css,v2.js} <prisharp>/apps/extension/assets/fonts/*.woff2 <work>/
node tools/prisharp/store/capture.cjs <work>/ext <work> tools/prisharp/store/scenes.json
node tools/prisharp/store/render.cjs <work> supabase.com nextjs.org nextjs.org railway.com stripe.com
```

- `scenes.json` lists the five screenshots: the list, a technology's evidence,
  Show on page, the dark theme and the settings. A scene can open a
  technology, click its "Show on page", or open the settings.
- `render.cjs` saves `store-1.png` to `store-5.png` at 1280×800, the size the
  store asks for, with the popup hanging from the toolbar button as in Chrome.
  The hosts it takes are the scenes' sites, in the same order.
- `node tools/prisharp/store/tiles.cjs <work>` makes the promotional tiles from
  `tile.html`: `tile-small.png` (440×280) and `tile-large.png` (1400×560, with
  the first scene's popup). Copy `tile.html` to `<work>` first, with
  Instrument Serif's italic as `instrument-serif-italic.woff2` (from
  `@fontsource/instrument-serif` in `<prisharp>/node_modules`).
- The store images live in the Prisharp repo, in `apps/extension/store/`,
  since they belong to the extension's listing.

## 4. A video

A video is a story: a script that sets every frame from the time alone.
`video/v1-markdown.js` is the Copy as Markdown video, the example to copy.

```sh
node tools/prisharp/video/record.cjs <work>/ext v1-markdown.js https://nextjs.org nextjs.org <work>/out
node tools/prisharp/video/sound.cjs <work>/out/events.json <work>/out/sound.wav
ffmpeg -framerate 30 -i <work>/out/frames/%05d.jpg -i <work>/out/sound.wav \
  -c:v libx264 -preset slow -crf 17 -pix_fmt yuv420p -profile:v high \
  -c:a aac -b:a 192k -shortest -movflags +faststart video.mp4
```

- `stage.html` and `stage.js` are the 1920×1080 frame: the lines, the guides, a
  cursor with a click ring, and a camera that zooms on each action. The real
  popup runs in an iframe.
- `record.cjs` seeks the story frame by frame at 30 fps and screenshots each
  frame, so nothing stutters. It writes the clicks to `events.json`.
- `sound.cjs` renders the Trackpad click at each event. The click is a 3 ms
  noise burst through band-passes at 1800 Hz and 3600 Hz with a 110 Hz body,
  and a softer release 90 ms later.
- To read what a copy button copied, a story replaces
  `navigator.clipboard.writeText` inside the iframe, as video 1 does.
- `video/v3-count.js` is the count on the toolbar icon. It is recorded with a
  narrower window, `VIEWPORT=1000x748` before the `node` command, and the
  sites after the output folder:
  `https://linear.app https://www.airbnb.com https://www.netflix.com`.
  The number drawn on the icon is the one the extension put on each site's
  tab, which `record.cjs` reads from the browser and prints. The popup opens
  with `&count=off`, so its switch starts off as in a fresh install. Chrome
  and Firefox turn it on without a question, so the video shows none.

## 5. Publishing

Finished images and videos go in `swipe/prisharp/`, published at
`https://swipe.renildo.dev/prisharp/<file>`. prisharp.com passes
`/media/<file>` on to them, so links posted before the move keep working.
