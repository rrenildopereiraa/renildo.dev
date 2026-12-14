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

| Scene                    | Post                    | Component                                                         |
| ------------------------ | ----------------------- | ----------------------------------------------------------------- |
| `hold.html`              | `hold-to-delete.mp4`    | Button, danger, hold to confirm                                   |
| `otp.html`               | `otp-wrong-code.mp4`    | OTP field, wrong then right code                                  |
| `depths.html`            | `four-depths.jpg`       | The four depths: Button secondary and primary, Toggle Group, Menu |
| `dropdown.html`          | `dropdown-grows.mp4`    | Menu grows from its button's corner, origin marked                |
| `radius.html`            | `nested-radius.jpg`     | Card, inner radius 24px vs 12px, corner circles drawn             |
| `truncate.html`          | `flex-truncate.jpg`     | Inbox rows, min-width: auto vs 0                                  |
| `press.html`             | `press-shrink.mp4`      | Buttons shrink to 96% while pressed                               |
| `viewport-height.html`   | `viewport-height.jpg`   | Phone checkout, 100vh vs 100dvh                                   |
| `placeholder-label.html` | `placeholder-label.jpg` | Form, placeholders vs labels                                      |
| `accordion.html`         | `accordion-height.mp4`  | FAQ, each answer opens to its measured height                     |
| `focus-visible.html`     | `focus-visible.jpg`     | Button after a click and after Tab, :focus vs :focus-visible      |
| `text-balance.html`      | `text-balance.jpg`      | Card title, text-wrap: wrap vs balance                            |
| `toasts.html`            | `toast-stack.mp4`       | Toasts stack, spread on hover                                     |
| `hover-phone.html`       | `hover-phone.jpg`       | Phone file list, :hover-only actions vs @pc                       |
| `line-length.html`       | `line-length.jpg`       | Paragraph, full width vs 65ch (shot at 960 and 1.25)              |
| `switch.html`            | `switch-stretch.mp4`    | Switch knob stretches while held                                  |
| `dark-shadow.html`       | `dark-shadow.jpg`       | Dark menu, shadow only vs a 1px light edge                        |
| `tap-target.html`        | `tap-target.jpg`        | Toolbar, 24px vs 44px buttons                                     |
| `skeleton.html`          | `skeleton-swap.mp4`     | Placeholders and content share each box                           |
| `caps-spacing.html`      | `caps-spacing.jpg`      | Small capital labels, letter-spacing 0 vs 0.1em                   |
| `focus-clipped.html`     | `focus-clipped.jpg`     | Chip row, ring clipped by o:h vs 4px padding                      |
| `reduced-motion.html`    | `reduced-motion.mp4`    | Steps slide, and fade with reduced motion                         |
| `icon-centre.html`       | `icon-centre.jpg`       | Buttons, inline icon on the baseline vs centred                   |
| `button-contrast.html`   | `button-contrast.jpg`   | Violet button, grey 3.5:1 vs white 7.4:1                          |
| `tooltip-delay.html`     | `tooltip-delay.mp4`     | Toolbar tooltips wait 500ms, then the next shows at once          |
| `prices-ab.html`         | `prices-quiz.jpg`       | Quiz: invoice with tabular vs default digits, labelled A and B    |
| `prices.html`            | `prices-answer.jpg`     | Answer: the same invoice, marked DO and DON'T                     |
| `numbers-right.html`     | `numbers-right.jpg`     | Cost table, numbers left-aligned vs right-aligned                 |
