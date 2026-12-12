# Fonts

`space-grotesk-400.ttf`, `space-grotesk-500.ttf` and `space-grotesk-700.ttf`
are static instances of [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk)
by Florian Karsten, fetched from Google Fonts (v22).

They are committed here because the CV is rendered to PDF by
`@react-pdf/renderer`, which embeds fonts from TrueType or OpenType files.
The `@fontsource-variable/space-grotesk` package the site uses ships woff2
only, which that renderer cannot read.

Licensed under the [SIL Open Font License 1.1](https://openfontlicense.org).
The upstream `OFL.txt` is not vendored here; add it from
[the source repository](https://github.com/floriankarsten/space-grotesk) if you
want the full text alongside the files.

`hanken-grotesk-700.ttf` is [Hanken Grotesk](https://fonts.google.com/specimen/Hanken+Grotesk)
Bold by Alfredo Marco Pradil, and `reenie-beanie-400.ttf` is
[Reenie Beanie](https://fonts.google.com/specimen/Reenie+Beanie) Regular by
James Grieshaber. Both were fetched from Google Fonts as TrueType and are used
for the page headings and the signature on the social cards. Satori draws those
cards and reads TrueType but not WOFF2; the site itself loads the same families
through `next/font`.

Licensed under the [SIL Open Font License 1.1](https://openfontlicense.org).
