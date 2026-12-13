# swipe.renildo.dev gallery

`swipe/` is deployed as its own static site, swipe.renildo.dev. This tool turns
the files in it into pages, so there is something to see at `/`.

```bash
pnpm swipe            # from the repo root, after adding or changing files in swipe/
```

It writes, all into `swipe/`:

| Output                  | What it is                                                         |
| ----------------------- | ------------------------------------------------------------------ |
| `index.html`            | Every file on one page, by category                                |
| `<category>/index.html` | One page per folder: `/stylecent/`, `/prisharp/`                   |
| `files.json`            | Every file with its URL, size, dimensions, duration and date added |
| `thumbs/`               | A 640px WebP of every image and video, a 480px clip of every video |
| `assets/`               | The page script, its Stylecent CSS, and skullet                    |
| `vercel.json`           | Cache headers                                                      |

A folder is a category; a subfolder (`prisharp/brand/`) or a known name prefix
(`spotted-`, `teardown-`) is a group in it. Titles and descriptions live in
`CATEGORIES` and `GROUPS` at the top of `build.mjs`.

## How the page stays light

- The grid loads thumbnails, never the originals: about 1.5 MB in all, against
  27 MB of originals. Each is fetched only as it nears the screen.
- Thumbnails are named by a hash of their file, so they are cached for a year
  and a changed file gets a new one. Pages, `files.json` and `assets/` are
  revalidated on every visit.
- While a thumbnail loads, skullet draws a skeleton of its exact size, in the
  same colors as renildo.dev (`src/lib/skeleton.ts`), so nothing moves.
- A video card plays its small clip on hover (mouse only, and not with reduced
  motion). The full file loads only in the viewer.
- With JavaScript off, every card is a plain link to its file.

## Checks

`vp test` runs `node build.mjs --check`, which fails if `swipe/` is out of date.
`pnpm --dir tools/swipe lint` checks the Stylecent classes.

Needs `ffmpeg` and `ffprobe` on the PATH for new files.
