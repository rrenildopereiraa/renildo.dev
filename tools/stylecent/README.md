# Stylecent promo

Short silent videos and images of components, for posting. Each scene is plain
HTML styled with Stylecent classes only: no React, no inline styles, no other
CSS. Scripts only add and remove classes.

The files they make live in `swipe/stylecent/`, published at
`https://swipe.renildo.dev/stylecent/<file>`.

## Rules

- Classes, roles and shadows come from `stylecent.config.mjs` and `roles.mjs`.
- Build with `stylecentcss@1.0.0`.
- Original ideas only: never recreate someone else's post.

## Setup

```bash
pnpm install
mkdir -p ~/.config/fontconfig && cp setup/fonts.conf ~/.config/fontconfig/ && fc-cache -f
```

The scenes render in `system-ui`. `setup/fonts.conf` maps it to Inter, the
closest font to SF in a Linux container.

## Making a video

```bash
pnpm build && pnpm lint
node scripts/rec.cjs hold.html rec-hold 400 scenes/hold.json
python3 scripts/cursor.py rec-hold ../../swipe/stylecent/hold-to-delete.mp4
```

`rec.cjs` slows the page clock 10x through CDP and takes 3x screenshots, so a
400px scene becomes 1200x1200. Scene timers must go through `window.SLOW`.
`cursor.py` draws the pointer afterwards, so it never touches the page, and
resamples to 60fps. A step file with a negative `x` records without a cursor.

## Making an image

```bash
pnpm build && pnpm lint
node scripts/shot.cjs depths.html ../../swipe/stylecent/four-depths.jpg 640 640 1.875
```

`shot.cjs` takes the viewport and a scale; 640 at 1.875 gives 1200x1200.
`setup/fonts.conf` also maps `ui-monospace`, the first font in `ff:m`, to
JetBrains Mono.

## Scenes

| Scene         | Post                 | Component                                                         |
| ------------- | -------------------- | ----------------------------------------------------------------- |
| `hold.html`   | `hold-to-delete.mp4` | Button, danger, hold to confirm                                   |
| `otp.html`    | `otp-wrong-code.mp4` | OTP field, wrong then right code                                  |
| `depths.html` | `four-depths.jpg`    | The four depths: Button secondary and primary, Toggle Group, Menu |
