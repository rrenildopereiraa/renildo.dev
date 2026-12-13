# swipe.renildo.dev gallery

`swipe/` is deployed as its own static site, swipe.renildo.dev. This tool turns
the files in it into pages, so there is something to see at `/`.

```bash
pnpm swipe            # from the repo root, after adding or changing files in swipe/
```

It writes, all into `swipe/`:

| Output                  | What it is                                                         |
| ----------------------- | ------------------------------------------------------------------ |
| `index.html`            | Every file on one page: a stage for one file, a strip for the rest |
| `<category>/index.html` | One page per folder: `/stylecent/`, `/prisharp/`                   |
| `files.json`            | Every file with its URL, size, dimensions, duration and date added |
| `thumbs/`               | A 640px WebP of every image and video                              |
| `assets/`               | The page script, its Stylecent CSS, and skullet                    |
| `vercel.json`           | Cache headers                                                      |

A folder is a category; a subfolder or a known name prefix
(`spotted-`, `teardown-`) is a group in it. Titles and descriptions live in
`CATEGORIES` and `GROUPS` at the top of `build.mjs`.
Each category's tab shows its project's icon, from `icons/<category>.svg`.

## How the page stays light

- The page shows one file at a time on a stage, with prev and next keys (also
  the arrow keys, and a swipe on touch screens) and a strip of thumbnails to pick
  from. `#<path>` in the URL opens on that file, and the link key copies its URL.
- The strip loads thumbnails, never the originals: about 1.5 MB in all, against
  27 MB of originals. Each is fetched only as it nears the screen.
- The stage shows the thumbnail at once and swaps in the original once it has
  decoded; the files on either side are fetched ahead. A video loads only when
  its Play key is pressed.
- Thumbnails are named by a hash of their file, so they are cached for a year
  and a changed file gets a new one. Pages, `files.json` and `assets/` are
  revalidated on every visit.
- While a thumbnail loads, skullet draws a skeleton of its exact size, in the
  same colors as renildo.dev (`src/lib/skeleton.ts`), so nothing moves.
- With JavaScript off, the stage shows the first file and every thumbnail is a
  plain link to its file.

## Checks

`vp test` runs `node build.mjs --check`, which fails if `swipe/` is out of date.
`pnpm --dir tools/swipe lint` checks the Stylecent classes.

Needs `ffmpeg` and `ffprobe` on the PATH for new files.
