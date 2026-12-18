# Stylecent week 2 posts (24 to 29 December 2026)

X only. Each day: a video at 09:00, an A/B quiz image at 14:00, and a DON'T/DO image at 18:00.
The answer goes out a few hours after the quiz, by hand, as a reply to it, with the `-answer.jpg` image.
Media is in `swipe/stylecent/`, served at `https://swipe.renildo.dev/stylecent/<file>`.

Wednesday 23 December (day 1) is in the same format: `tooltip-delay.mp4`, `prices-quiz.jpg` / `prices-answer.jpg`, `numbers-right.jpg`.

## Thursday 24

- **09:00** `tabs-slide.mp4`
  - Text: When the tab changes, let the underline slide to it. 250ms is enough for the eye to follow where it went.
  - Alt: Two tab bars. In the top one the underline jumps to the clicked tab; in the bottom one it slides there in 250ms.
- **14:00** `photo-text-quiz.jpg`
  - Text: which photo card can you read the title on? A or B
  - Alt: Two photo cards with a white title, labelled A and B. A has the text straight on the photo; B has a dark layer under the text.
- **Reply** `photo-text-answer.jpg`
  - Text: B. a 50% black layer between the photo and the text keeps white text readable on any photo: background: rgb(0 0 0 / 50%)
- **18:00** `avatar-edge.jpg`
  - Text: give pale avatars a 1px inner outline, so they don't melt into the background
  - Alt: A team list with pale avatars, shown without an edge and with a faint 1px outline inside each one, plus a 3x zoom.

## Friday 25

- **09:00** `copy-width.mp4`
  - Text: A copy button that changes to "Copied" should keep its width, so nothing beside it moves.
  - Alt: Two copy buttons. The top one grows from 85px to 98px when its label changes; the bottom one stays 112px.
- **14:00** `avatar-ring-quiz.jpg`
  - Text: which avatar stack keeps every face apart? A or B
  - Alt: Two rows of overlapping avatars, labelled A and B. A has a ring around each avatar; B has none.
- **Reply** `avatar-ring-answer.jpg`
  - Text: A. a 2px ring in the background colour separates each avatar from the next: border: 2px solid var(--background)
- **18:00** `card-gap.jpg`
  - Text: make the gap between cards wider than the padding inside them, so each card reads as its own group
  - Alt: Four stat cards, first with a gap smaller than their padding, then with a gap larger than their padding.

## Saturday 26

- **09:00** `dialog-timing.mp4`
  - Text: A dialog can close faster than it opens. 250ms in, 150ms out: people wait to see it arrive, not to see it leave.
  - Alt: A delete dialog opens in 250ms and closes in 150ms, with a bar timing each.
- **14:00** `file-names-quiz.jpg`
  - Text: which list tells you which file is which? A or B
  - Alt: Two lists of three long file names, labelled A and B. A cuts each name at the end; B cuts it in the middle.
- **Reply** `file-names-answer.jpg`
  - Text: B. cut long names in the middle, so the end that tells files apart (v1, v2, .pdf) stays visible
- **18:00** `delete-label.jpg`
  - Text: name the button after what it does: "Delete project", not "OK"
  - Alt: Two delete dialogs, one with an OK button, one with a Delete project button.

## Sunday 27

- **09:00** `loading-width.mp4`
  - Text: When a button shows a spinner, keep the label in place but hidden, so the button keeps its width.
  - Alt: Two save buttons. The top one shrinks from 128px to 50px around its spinner; the bottom one stays 128px.
- **14:00** `form-error-quiz.jpg`
  - Text: which form tells you what to fix? A or B
  - Alt: Two sign-up forms, labelled A and B. A shows one error at the top; B shows it under the password field.
- **Reply** `form-error-answer.jpg`
  - Text: B. put the error under the field it belongs to, and say what to change: "Use at least 8 characters"
- **18:00** `digit-groups.jpg`
  - Text: group the digits in big numbers: 1,284,000 reads faster than 1284000
  - Alt: A stats panel, with numbers written without separators and then with commas.

## Monday 28

- **09:00** `stagger.mp4`
  - Text: Rows that appear 30ms apart read as a list loading in order. All at once looks like a jump.
  - Alt: Two file lists load. The left shows every row at once; the right fades each row in 30ms after the last.
- **14:00** `plan-pick-quiz.jpg`
  - Text: which one makes it clear which plan is chosen? A or B
  - Alt: Two plan pickers, labelled A and B. A marks the chosen plan with colour and a check; B with colour only.
- **Reply** `plan-pick-answer.jpg`
  - Text: A. colour plus a check mark. colour alone fails for about 1 in 12 men, who have a colour vision deficiency
- **18:00** `row-click.jpg`
  - Text: make the whole row clickable, not just the text
  - Alt: A settings list, with the clickable area hatched: only the text first, then the whole row.

## Tuesday 29

- **09:00** `easing.mp4`
  - Text: Things that appear should ease out: fast at the start, slow at the end. Linear feels mechanical.
  - Alt: The same menu opening in 400ms, linear on the left, ease-out on the right.
- **14:00** `heading-lh-quiz.jpg`
  - Text: which heading reads as one block? A or B
  - Alt: The same two-line heading, labelled A and B. A has line-height 1.5; B has 1.25.
- **Reply** `heading-lh-answer.jpg`
  - Text: B. big headings need less line height than body text. 1.25 keeps the lines together: line-height: 1.25
- **18:00** `empty-state.jpg`
  - Text: an empty table should say why it's empty and what to do next
  - Alt: An invoices table, first empty, then with "No invoices yet" and a New invoice button.
