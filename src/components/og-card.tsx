// biome-ignore-all lint/performance/noImgElement: Satori rasterises this tree, it never reaches a browser.

import { readFileSync } from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
import { site } from "@/site.config.ts";

export const OG_SIZE = { width: 1200, height: 630 };

const COLOR = {
  page: "#151724",
  text: "#e7e9f6",
  dim: "#949ac0",
  accent: "#bec6f2",
  border: "#232741",
};

const AVATAR = `data:image/png;base64,${readFileSync(
  path.join(process.cwd(), "public", "avatar.png"),
).toString("base64")}`;

function Aurora() {
  const blobs = [
    { color: "#2b3363", left: -140 },
    { color: "#342a52", left: 260 },
    { color: "#23433b", left: 660 },
    { color: "#452c3a", left: 980 },
  ];

  return (
    <div style={{ display: "flex", position: "absolute", top: 0, left: 0 }}>
      {blobs.map((blob) => (
        <div
          key={blob.color}
          style={{
            position: "absolute",
            top: -300,
            left: blob.left,
            width: 620,
            height: 620,
            borderRadius: 9999,
            backgroundImage: `radial-gradient(circle, ${blob.color} 0%, rgba(21, 23, 36, 0) 70%)`,
          }}
        />
      ))}
    </div>
  );
}

export function OgCard({
  eyebrow,
  title,
  description,
  footnote,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  footnote: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        position: "relative",
        width: "100%",
        height: "100%",
        padding: 72,
        backgroundColor: COLOR.page,
        color: COLOR.text,
        fontFamily: "Geist",
      }}
    >
      <Aurora />

      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <img
          src={AVATAR}
          width={44}
          height={44}
          alt=""
          style={{ borderRadius: 9999, border: `1px solid ${COLOR.border}` }}
        />
        <span style={{ fontSize: 24, letterSpacing: 0.4, color: COLOR.dim }}>{eyebrow}</span>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          justifyContent: "center",
          paddingRight: 40,
        }}
      >
        <div
          style={{
            display: "flex",
            fontFamily: "Hanken Grotesk",
            fontWeight: 700,
            fontSize: 64,
            lineHeight: 1.2,
            letterSpacing: -1.3,
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 28,
            lineHeight: 1.45,
            color: COLOR.dim,
          }}
        >
          {description}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          marginTop: 26,
        }}
      >
        <span style={{ fontSize: 22, color: COLOR.dim }}>{footnote}</span>
        <span
          style={{ fontFamily: "Reenie Beanie", fontSize: 58, lineHeight: 1, color: COLOR.accent }}
        >
          {site.firstName}
        </span>
      </div>
    </div>
  );
}
