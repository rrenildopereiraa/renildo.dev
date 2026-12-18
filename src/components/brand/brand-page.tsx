import {
  IconArrowLeft,
  IconArrowUpRight,
  IconDownload,
  IconPointFilled,
} from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, Fragment, type ReactNode } from "react";
import { cmyk, readableOn, rgb } from "@/brand/color.ts";
import type { BrandGuide, Row } from "@/brand/types.ts";
import { BRAND_FONT_CLASSES } from "@/lib/brand-fonts.ts";
import { DISPLAY_STYLE, MONO_STYLE } from "@/lib/fonts.ts";
import { ThemeToggle } from "../theme-toggle.tsx";
import { BrandActions } from "./brand-actions.tsx";
import { BRAND_SECTIONS } from "@/brand/sections.ts";
import { BrandNav } from "./brand-nav.tsx";
import styles from "./lockup-sizes.module.css";
import { Prose } from "./prose.tsx";
import { TypeScale } from "./type-scale.tsx";

const TILE = "br:xl bw:1 bs:s bc:border o:h";
const CAPTION = "m:0 fs:xs c:text-dim";
const H3 = "m:0 fs:lg fw:600";
const DOT = 5;

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** An ISO date as `8 December 2026`, without a locale's say. */
function longDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

function Dot() {
  return <IconPointFilled size={DOT} aria-hidden="true" />;
}

function Section({ id, children }: { id: string; children: ReactNode }) {
  const index = BRAND_SECTIONS.findIndex((s) => s.id === id);
  const label = BRAND_SECTIONS[index].label;
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="d:f fd:c g:16 pt:24">
      <span id={`${id}-title`} className="d:f ai:c g:2 fs:xs c:text-dim" style={MONO_STYLE}>
        {String(index + 1).padStart(2, "0")}
        <Dot />
        {label}
      </span>
      {children}
    </section>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="d:f fd:c g:5">
      <h3 className={H3}>{title}</h3>
      {children}
    </div>
  );
}

function Rows({ rows }: { rows: Row[] }) {
  return (
    <dl className="m:0 btw:1 bs:s bc:border">
      {rows.map((row) => (
        <div key={row.label} className="d:g @sm:gtc:3 g:2 py:4 bbw:1 bs:s bc:border">
          <dt className="fs:sm fw:500">{row.label}</dt>
          <dd className="m:0 fs:sm c:text-dim @sm:gc-s:2">
            <Prose text={row.text} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Logo({
  src,
  height,
  ratio,
  eager,
}: {
  src: string;
  height: number;
  ratio: number;
  eager?: boolean;
}) {
  return (
    <Image
      src={src}
      alt=""
      width={Math.round(height * ratio)}
      height={height}
      loading={eager ? "eager" : undefined}
      className="d:b max-w:100% h:auto"
    />
  );
}

function Shot({ src, url, alt }: { src: string; url: string; alt: string }) {
  const host = url
    .replace(/^https?:\/\/(www\.)?/, "")
    .replace(/[?#].*$/, "")
    .replace(/\/$/, "");
  return (
    <figure className="m:0 d:f fd:c g:3">
      <Image
        src={src}
        alt={alt}
        width={1440}
        height={900}
        sizes="(min-width: 64rem) 45rem, 100vw"
        unoptimized
        className={`d:b w:100% h:auto ar:var(--ar) of:c op:t ${TILE}`}
        style={{ "--ar": "16 / 10" } as CSSProperties}
      />
      <figcaption className={CAPTION} style={MONO_STYLE}>
        <a href={url} className="c:text-dim td:none h:c:text">
          {host}
        </a>
      </figcaption>
    </figure>
  );
}

export function BrandPage({ guide, createdAt }: { guide: BrandGuide; createdAt: string }) {
  const { marks, tiles, scale } = guide;
  const markWidth = 80;
  const markHeight = Math.round(markWidth / marks.markRatio);
  const facts = [
    { label: "Product", text: guide.product },
    { label: "Created at", text: longDate(createdAt) },
    { label: "Site", text: guide.site, href: `https://${guide.site}` },
  ];

  return (
    <div className={`min-h:dvh bg:page c:text s::bg:accent/25 ${BRAND_FONT_CLASSES}`}>
      <div className="max-w:300 mx:auto px:6 d:f g:12">
        <aside className="d:none @lg:d:f fd:c g:8 p:st t:0 h:dvh py:10 w:80 fs:0">
          <div className="d:f ai:c jc:sb">
            <Link
              href="/#projects"
              className="d:if ai:c g:2 fs:xs td:none c:text-dim h:c:text tp:c tdu:150"
            >
              <IconArrowLeft size={15} stroke={1.5} aria-hidden="true" />
              All projects
            </Link>
            <span className="fs:xs c:text-dim/60" style={MONO_STYLE}>
              CH. 01–{String(BRAND_SECTIONS.length).padStart(2, "0")}
            </span>
          </div>
          <BrandNav />
          <ThemeToggle minimal />
        </aside>

        <main id="main" className="f:1 min-w:0 max-w:180 pb:32">
          <div className="d:f @lg:d:none ai:c jc:sb pt:8">
            <Link href="/#projects" className="d:if ai:c g:2 fs:sm td:none c:text-dim h:c:text">
              <IconArrowLeft size={16} stroke={1.5} aria-hidden="true" />
              All projects
            </Link>
            <ThemeToggle />
          </div>

          {/* 01 Foundation */}
          <section
            id="foundation"
            aria-labelledby="foundation-title"
            className="d:f fd:c g:6 pt:10"
          >
            <span className="d:f ai:c g:2 fs:xs c:text-dim" style={MONO_STYLE}>
              01
              <Dot />
              Foundation
            </span>
            <div className="d:f fd:c g:3">
              <h1 id="foundation-title" className="m:0 fs:4xl lh:2" style={DISPLAY_STYLE}>
                {guide.name} guidelines
              </h1>
              <p className="m:0 fs:lg c:text-dim lh:4">{guide.tagline}</p>
            </div>
            <div
              className={`d:f ai:c jc:c w:100% px:6 ar:var(--ar) ${TILE}`}
              style={{ "--ar": "1200 / 630", background: tiles.light } as CSSProperties}
            >
              <Logo src={marks.logoLight} height={104} ratio={marks.logoRatio} />
            </div>
            <div className="d:g @md:gtc:3 g:8 pt:6 btw:1 bs:s bc:border">
              <p className="m:0 fs:sm lh:5 @md:gc-s:2">
                <Prose text={guide.intro} />
              </p>
              <dl className="m:0 d:g gtc:2 g:2 fs:xs">
                {facts.map((fact) => (
                  <Fragment key={fact.label}>
                    <dt className="c:text-dim">{fact.label}</dt>
                    <dd className="m:0 ow:bw">
                      {fact.href ? (
                        <a
                          href={fact.href}
                          className="c:text td:none bbw:1 bs:s bc:accent/40 h:c:accent h:bc:accent tp:c tdu:150"
                        >
                          {fact.text}
                        </a>
                      ) : (
                        fact.text
                      )}
                    </dd>
                  </Fragment>
                ))}
              </dl>
            </div>
          </section>

          <Section id="marks">
            <Block title="Lockup sizes">
              <ul
                className={`m:0 px:8 py:2 lst:none ${TILE}`}
                style={{ background: `light-dark(${tiles.light}, ${tiles.dark})` }}
              >
                {[48, 38, 30, 22].map((h, i) => (
                  <li key={h} className="d:f ai:c jc:sb g:4 py:6 bbw:1 lc:bbw:0 bs:s bc:border">
                    <div className="min-w:0">
                      <span className={styles.light}>
                        <Logo src={marks.logoLight} height={h} ratio={marks.logoRatio} eager />
                      </span>
                      <span className={styles.dark}>
                        <Logo src={marks.logoDark} height={h} ratio={marks.logoRatio} eager />
                      </span>
                    </div>
                    <span className="d:f ai:c g:1 fs:xs c:text-dim ws:nw" style={MONO_STYLE}>
                      {h} px
                      {i === 3 && (
                        <>
                          <Dot />
                          smallest
                        </>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </Block>

            <Block title="On light and on dark">
              <div className="d:g @sm:gtc:2 g:4">
                {[
                  { bg: tiles.light, src: marks.logoLight, note: marks.lightNote },
                  { bg: tiles.dark, src: marks.logoDark, note: marks.darkNote },
                ].map((tile) => (
                  <figure key={tile.src} className="m:0 d:f fd:c g:3">
                    <div
                      className={`d:f ai:c jc:c ar:1/1 px:8 ${TILE}`}
                      style={{ background: tile.bg }}
                    >
                      {/* a wide wordmark is capped by width so it keeps clear space */}
                      <Logo
                        src={tile.src}
                        height={Math.min(56, Math.round(240 / marks.logoRatio))}
                        ratio={marks.logoRatio}
                      />
                    </div>
                    <figcaption className={CAPTION}>
                      <Prose text={tile.note} />
                    </figcaption>
                  </figure>
                ))}
              </div>
            </Block>

            <Block title="Space around the mark">
              <div
                className={`p:r d:g h:72 ${TILE}`}
                style={{
                  background: tiles.light,
                  gridTemplateColumns: `1fr ${markWidth * 2}px 1fr`,
                  gridTemplateRows: `1fr ${markHeight * 2}px 1fr`,
                }}
              >
                {[
                  { left: `calc(50% - ${markWidth}px)` },
                  { left: `calc(50% + ${markWidth}px)` },
                  { top: `calc(50% - ${markHeight}px)` },
                  { top: `calc(50% + ${markHeight}px)` },
                ].map((line) => (
                  <span
                    key={JSON.stringify(line)}
                    aria-hidden="true"
                    className={`p:a bg:text-dim/30 ${"left" in line ? "t:0 b:0 w:px" : "l:0 r:0 h:px"}`}
                    style={line}
                  />
                ))}
                <div className="gcs:2 grs:2 d:f ai:c jc:c">
                  <Image src={marks.markLight} alt="" width={markWidth} height={markHeight} />
                </div>
              </div>
              <Rows rows={marks.placement} />
            </Block>
          </Section>

          <Section id="color">
            <Block title="Core palette">
              <ul className="m:0 p:0 lst:none d:g gtc:2 @sm:gtc:5 g:3">
                {guide.colors.map((c) => (
                  <li key={c.name} className="d:f fd:c g:3">
                    <span
                      className="d:b ar:4/3 br:lg bw:1 bs:s bc:border"
                      style={{ background: `light-dark(${c.light}, ${c.dark})` }}
                    />
                    <span className="fs:sm fw:500">{c.name}</span>
                    <span className="fs:xs c:text-dim lh:5" style={MONO_STYLE}>
                      HEX {c.light}
                      <br />
                      {rgb(c.light)}
                      <br />
                      {cmyk(c.light)}
                    </span>
                  </li>
                ))}
              </ul>
            </Block>

            <Block title="Proportions">
              <div className={`d:f h:20 ${TILE}`}>
                {guide.colors.map((c) => (
                  <span
                    key={c.name}
                    className="p:3 fs:xs"
                    style={{
                      ...MONO_STYLE,
                      flexGrow: c.share,
                      background: c.light,
                      color: readableOn(c.light),
                    }}
                  >
                    {c.share}%
                  </span>
                ))}
              </div>
            </Block>

            <Block title="Readable combinations">
              <ul className="m:0 p:0 lst:none btw:1 bs:s bc:border">
                {guide.pairs.map((pair) => (
                  <li key={pair.label} className="d:f ai:c g:4 py:3 bbw:1 bs:s bc:border">
                    <span
                      aria-hidden="true"
                      className="d:f ai:c jc:c w:16 h:10 br:md bw:1 bs:s bc:border fs:lg"
                      style={{
                        background: pair.background,
                        color: pair.foreground,
                        fontFamily: scale.heading.family,
                      }}
                    >
                      Aa
                    </span>
                    <span className="f:1 fs:sm">{pair.label}</span>
                  </li>
                ))}
              </ul>
            </Block>

            <Block title="Color in practice">
              <Rows rows={guide.colorRules} />
            </Block>
          </Section>

          <Section id="type">
            <Block title="Typefaces">
              <ul className="m:0 p:0 lst:none btw:1 bs:s bc:border">
                {guide.typefaces.map((face) => (
                  <li key={face.name} className="d:g @sm:gtc:2 g:6 py:6 bbw:1 bs:s bc:border ai:c">
                    <span
                      className="fs:6xl lh:1"
                      style={{ fontFamily: face.family, fontWeight: face.weight }}
                    >
                      Aa Gg 09
                    </span>
                    <span className="d:f fd:c g:1">
                      <span className="fs:sm fw:600">{face.name}</span>
                      <span className="fs:sm">{face.role}</span>
                      <span className="fs:xs c:text-dim lh:5">{face.notes}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </Block>

            <TypeScale guide={guide} />
          </Section>

          <Section id="applications">
            <Block title="Social profile">
              <figure className="m:0 d:f fd:c g:3">
                <div className={`p:r ${TILE}`}>
                  <div
                    className="ar:var(--ar) bg:plate"
                    style={{ "--ar": "3 / 1" } as CSSProperties}
                  />
                  <div className="p:a l:6 b:6 w:28 h:28 br:9999 bg:white bs-o:lift d:f ai:c jc:c">
                    <Image
                      src={marks.markLight}
                      alt=""
                      width={48}
                      height={Math.round(48 / marks.markRatio)}
                    />
                  </div>
                </div>
                <figcaption className={CAPTION}>
                  X header at 1500 × 500 with the mark alone as the avatar.
                </figcaption>
              </figure>
            </Block>

            <Block title="App icon">
              <div className="d:g @sm:gtc:2 g:4">
                {[
                  { frame: "bg:white bs-o:lift", src: marks.markLight },
                  { frame: "bs-o:lift-dark", src: marks.markDark, bg: tiles.dark },
                ].map((icon) => (
                  <div key={icon.src} className={`d:f fd:c ai:c jc:c g:3 ar:4/3 bg:white ${TILE}`}>
                    <span
                      className={`d:f ai:c jc:c w:36 h:36 br:3xl ${icon.frame}`}
                      style={icon.bg ? { background: icon.bg } : undefined}
                    >
                      <Image
                        src={icon.src}
                        alt=""
                        width={84}
                        height={Math.round(84 / marks.markRatio)}
                      />
                    </span>
                    <span className="fs:sm fw:500" style={{ color: "#1c1c1e" }}>
                      {guide.name}
                    </span>
                  </div>
                ))}
              </div>
              <p className={CAPTION}>
                <Prose text="Light and dark icons on [white](#ffffff). The shadow sets the frame apart." />
              </p>
            </Block>

            <Block title="Product">
              {guide.screenshots[0] && (
                <Shot
                  src={guide.screenshots[0].image}
                  url={guide.screenshots[0].url}
                  alt={`${guide.name} page`}
                />
              )}
              <div className="d:g @sm:gtc:2 g:4">
                {guide.screenshots.slice(1).map((shot) => (
                  <Shot key={shot.url} src={shot.image} url={shot.url} alt={`${guide.name} page`} />
                ))}
              </div>
            </Block>
          </Section>

          <Section id="open-graph">
            <Block title="Open Graph">
              <figure className="m:0 d:f fd:c g:3">
                <Image
                  src={guide.openGraph.image}
                  alt={`${guide.name} Open Graph image`}
                  width={1200}
                  height={630}
                  sizes="(min-width: 64rem) 45rem, 100vw"
                  className={`d:b w:100% h:auto ${TILE}`}
                />
                <figcaption className={`${CAPTION} d:f ai:c g:2`} style={MONO_STYLE}>
                  {guide.site}/og.png
                  <IconPointFilled size={DOT} aria-hidden="true" />
                  1200 × 630
                </figcaption>
              </figure>
            </Block>
          </Section>

          <Section id="exports">
            <Block title="Assets">
              <ul className="m:0 p:0 lst:none d:g gtc:2 @md:gtc:3 g:5">
                {guide.exports.map((item) => (
                  <li key={item.label} className="d:f fd:c g:3">
                    <div
                      className={`p:r d:f ai:c jc:c ar:4/3 px:8 ${TILE}`}
                      style={{ background: tiles[item.tile] }}
                    >
                      <Image
                        src={item.preview}
                        alt=""
                        width={240}
                        height={240}
                        className={`w:auto max-w:100% ${item.preview.includes("-logo-") ? "h:8" : "h:14"}`}
                      />
                    </div>
                    <div className="d:f fw:w ai:c jc:sb cg:3">
                      <span className="fs:sm fw:500">{item.label}</span>
                      <span className="d:f g:1">
                        {item.files.map((file) => (
                          <a
                            key={file.href}
                            href={file.href}
                            download
                            aria-label={`Download ${item.label} as ${file.label}`}
                            className="d:if ai:c g:1 px:2 py:1 br:md fs:xs c:text-dim td:none h:bg:surface-2 h:c:text tp:c tdu:150"
                            style={MONO_STYLE}
                          >
                            <IconDownload size={13} stroke={1.5} aria-hidden="true" />
                            {file.label}
                          </a>
                        ))}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="d:f fw:w ai:c jc:sb g:4">
                <BrandActions guide={guide} />
                <a
                  href="https://fonts.google.com"
                  className="d:if ai:c g:1 fs:sm c:text-dim h:c:text td:none"
                >
                  {guide.typefaces.map((f) => f.name).join(", ")} on Google Fonts
                  <IconArrowUpRight size={14} stroke={1.5} aria-hidden="true" />
                </a>
              </div>
            </Block>
          </Section>
        </main>
      </div>
    </div>
  );
}
