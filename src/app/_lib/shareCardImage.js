// The share card: the 1200 x 630 image a link to this site shows when it is shared (LinkedIn, X,
// iMessage, Slack). Design B of docs/site.md → Design: a yellow title on blue with the orange bar
// under it, as in the favicon. Rendered by the opengraph-image and twitter-image routes, at build
// time and again whenever the cms tag is expired, so the image never needs making by hand.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

import { SITE_URL } from "@/app/_lib/siteMetadata";

export const SHARE_CARD_SIZE = { width: 1200, height: 630 };
export const SHARE_CARD_CONTENT_TYPE = "image/png";

// The palette of globals.css: ImageResponse can't read CSS variables, so the values are repeated.
const BLUE = "#064f6e";
const YELLOW = "#f5ecc2";
const ORANGE = "#f99d1b";

// The domain as it reads in the card's corner, without the www.
const DOMAIN = new URL(SITE_URL).hostname.replace(/^www\./, "");

// ImageResponse reads only ttf, otf or woff files, not the next/font the pages use. Read once,
// from the project root, so the files are traced into the deployment for regeneration.
const FONTS_DIR = join(process.cwd(), "src/app/_fonts");
const fontsLoaded = Promise.all([
  readFile(join(FONTS_DIR, "SpaceGrotesk-Bold.ttf")),
  readFile(join(FONTS_DIR, "IBMPlexMono-Regular.ttf")),
  readFile(join(FONTS_DIR, "IBMPlexMono-Bold.ttf")),
]);

// A long title steps down in size so it still fits the card.
function titleSize(title) {
  if (title.length <= 30) return 104;
  if (title.length <= 60) return 84;
  return 68;
}

// byline and subtitle are optional: either one left out is not drawn.
export async function shareCardImage({ title, subtitle, byline }) {
  const [grotesk, monoRegular, monoBold] = await fontsLoaded;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "72px 80px",
        background: BLUE,
        color: YELLOW,
        fontFamily: "IBM Plex Mono",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: byline ? "space-between" : "flex-end",
          fontSize: 30,
          fontWeight: 700,
        }}
      >
        {byline && <span>{byline}</span>}
        <span style={{ color: ORANGE }}>{DOMAIN}</span>
      </div>
      <div
        style={{
          marginTop: "auto",
          fontFamily: "Space Grotesk",
          fontSize: titleSize(title),
          fontWeight: 700,
          letterSpacing: "-0.02em",
          lineHeight: 1.02,
        }}
      >
        {title}
      </div>
      <div
        style={{
          width: 260,
          height: 18,
          background: ORANGE,
          margin: subtitle ? "40px 0 32px" : "40px 0 0",
        }}
      />
      {subtitle && <div style={{ fontSize: 34 }}>{subtitle}</div>}
    </div>,
    {
      ...SHARE_CARD_SIZE,
      fonts: [
        { name: "Space Grotesk", data: grotesk, weight: 700, style: "normal" },
        {
          name: "IBM Plex Mono",
          data: monoRegular,
          weight: 400,
          style: "normal",
        },
        { name: "IBM Plex Mono", data: monoBold, weight: 700, style: "normal" },
      ],
    },
  );
}
