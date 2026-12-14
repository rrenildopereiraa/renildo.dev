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

| Scene                    | Post                     | Component                                                         |
| ------------------------ | ------------------------ | ----------------------------------------------------------------- |
| `hold.html`              | `hold-to-delete.mp4`     | Button, danger, hold to confirm                                   |
| `otp.html`               | `otp-wrong-code.mp4`     | OTP field, wrong then right code                                  |
| `depths.html`            | `four-depths.jpg`        | The four depths: Button secondary and primary, Toggle Group, Menu |
| `dropdown.html`          | `dropdown-grows.mp4`     | Menu grows from its button's corner, origin marked                |
| `radius.html`            | `nested-radius.jpg`      | Card, inner radius 24px vs 12px, corner circles drawn             |
| `truncate.html`          | `flex-truncate.jpg`      | Inbox rows, min-width: auto vs 0                                  |
| `press.html`             | `press-shrink.mp4`       | Buttons shrink to 96% while pressed                               |
| `viewport-height.html`   | `viewport-height.jpg`    | Phone checkout, 100vh vs 100dvh                                   |
| `placeholder-label.html` | `placeholder-label.jpg`  | Form, placeholders vs labels                                      |
| `accordion.html`         | `accordion-height.mp4`   | FAQ, each answer opens to its measured height                     |
| `focus-visible.html`     | `focus-visible.jpg`      | Button after a click and after Tab, :focus vs :focus-visible      |
| `text-balance.html`      | `text-balance.jpg`       | Card title, text-wrap: wrap vs balance                            |
| `toasts.html`            | `toast-stack.mp4`        | Toasts stack, spread on hover                                     |
| `hover-phone.html`       | `hover-phone.jpg`        | Phone file list, :hover-only actions vs @pc                       |
| `line-length.html`       | `line-length.jpg`        | Paragraph, full width vs 65ch (shot at 960 and 1.25)              |
| `switch.html`            | `switch-stretch.mp4`     | Switch knob stretches while held                                  |
| `dark-shadow.html`       | `dark-shadow.jpg`        | Dark menu, shadow only vs a 1px light edge                        |
| `tap-target.html`        | `tap-target.jpg`         | Toolbar, 24px vs 44px buttons                                     |
| `skeleton.html`          | `skeleton-swap.mp4`      | Placeholders and content share each box                           |
| `caps-spacing.html`      | `caps-spacing.jpg`       | Small capital labels, letter-spacing 0 vs 0.1em                   |
| `focus-clipped.html`     | `focus-clipped.jpg`      | Chip row, ring clipped by o:h vs 4px padding                      |
| `reduced-motion.html`    | `reduced-motion.mp4`     | Steps slide, and fade with reduced motion                         |
| `icon-centre.html`       | `icon-centre.jpg`        | Buttons, inline icon on the baseline vs centred                   |
| `button-contrast.html`   | `button-contrast.jpg`    | Violet button, grey 3.5:1 vs white 7.4:1                          |
| `tooltip-delay.html`     | `tooltip-delay.mp4`      | Toolbar tooltips wait 500ms, then the next shows at once          |
| `prices-ab.html`         | `prices-quiz.jpg`        | Quiz: invoice with tabular vs default digits, labelled A and B    |
| `prices.html`            | `prices-answer.jpg`      | Answer: the same invoice, marked DO and DON'T                     |
| `numbers-right.html`     | `numbers-right.jpg`      | Cost table, numbers left-aligned vs right-aligned                 |
| `photo-text-ab.html`     | `photo-text-quiz.jpg`    | Quiz: white text on a photo, with and without a dark layer        |
| `photo-text.html`        | `photo-text-answer.jpg`  | Answer: the same photos, marked DO and DON'T                      |
| `avatar-edge.html`       | `avatar-edge.jpg`        | Pale avatars, no edge vs a 1px inner outline                      |
| `tabs-slide.html`        | `tabs-slide.mp4`         | Tab underline jumps vs slides in 250ms                            |
| `avatar-ring-ab.html`    | `avatar-ring-quiz.jpg`   | Quiz: overlapping avatars, with and without a ring                |
| `avatar-ring.html`       | `avatar-ring-answer.jpg` | Answer: the same avatars, marked DO and DON'T                     |
| `card-gap.html`          | `card-gap.jpg`           | Stat cards, gap smaller vs larger than the padding                |
| `copy-width.html`        | `copy-width.mp4`         | Copy button grows on "Copied" vs keeps its width                  |
| `file-names-ab.html`     | `file-names-quiz.jpg`    | Quiz: long file names cut at the end vs in the middle             |
| `file-names.html`        | `file-names-answer.jpg`  | Answer: the same list, marked DO and DON'T                        |
| `delete-label.html`      | `delete-label.jpg`       | Delete dialog, "OK" vs "Delete project"                           |
| `dialog-timing.html`     | `dialog-timing.mp4`      | Dialog opens in 250ms and closes in 150ms                         |
| `form-error-ab.html`     | `form-error-quiz.jpg`    | Quiz: form error at the top vs under the field                    |
| `form-error.html`        | `form-error-answer.jpg`  | Answer: the same form, marked DO and DON'T                        |
| `digit-groups.html`      | `digit-groups.jpg`       | Stats, 1284000 vs 1,284,000                                       |
| `loading-width.html`     | `loading-width.mp4`      | Save button shrinks to a spinner vs keeps its width               |
| `plan-pick-ab.html`      | `plan-pick-quiz.jpg`     | Quiz: chosen plan shown by colour alone vs colour and a check     |
| `plan-pick.html`         | `plan-pick-answer.jpg`   | Answer: the same plans, marked DO and DON'T                       |
| `row-click.html`         | `row-click.jpg`          | Settings list, link on the text vs the whole row                  |
| `stagger.html`           | `stagger.mp4`            | List rows appear at once vs 30ms apart                            |
| `heading-lh-ab.html`     | `heading-lh-quiz.jpg`    | Quiz: heading with line-height 1.5 vs 1.25                        |
| `heading-lh.html`        | `heading-lh-answer.jpg`  | Answer: the same heading, marked DO and DON'T                     |
| `empty-state.html`       | `empty-state.jpg`        | Invoices table, empty vs a message and a button                   |
| `easing.html`            | `easing.mp4`             | Menu opens in 400ms, linear vs ease-out                           |
