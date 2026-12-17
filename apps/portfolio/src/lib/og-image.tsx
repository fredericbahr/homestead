import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { Resvg } from "@resvg/resvg-js";
import satori from "satori";
import { type OgImage, ogImageSize } from "./og.ts";

// The dark theme's colors from global.css, in hex because satori does not read oklch.
const colors = { background: "#1a202c", foreground: "#fafafa", muted: "#a1a1a1", primary: "#5db568" };

// Titles longer than this get the smaller font size, so they fit on one or two lines.
const longTitleLength = 16;

const require = createRequire(import.meta.url);

// satori reads woff but not woff2, so these come from @fontsource rather than the Astro Fonts API.
async function loadFont(weight: 400 | 700) {
  const file = require.resolve(`@fontsource/orbitron/files/orbitron-latin-${weight}-normal.woff`);
  return { name: "Orbitron", data: await readFile(file), weight, style: "normal" as const };
}

const fonts = Promise.all([loadFont(400), loadFont(700)]);

export async function renderOgImage({ eyebrow, title, subtitle }: OgImage): Promise<Uint8Array<ArrayBuffer>> {
  const svg = await satori(
    <div
      style={{
        display: "flex",
        // satori sizes boxes as content-box, so the padding sits on an inner flex child, not here.
        width: "100%",
        height: "100%",
        backgroundColor: colors.background,
        color: colors.foreground,
        fontFamily: "Orbitron",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
          justifyContent: "space-between",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", fontSize: 32, color: colors.primary, letterSpacing: 2 }}>{eyebrow}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              fontSize: title.length > longTitleLength ? 64 : 88,
              fontWeight: 700,
              lineHeight: 1.1,
            }}
          >
            {title}
          </div>
          <div style={{ display: "flex", fontSize: 36, color: colors.muted }}>{subtitle}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ width: 96, height: 8, backgroundColor: colors.primary }} />
          <div style={{ display: "flex", fontSize: 26, color: colors.muted }}>fredericbahr.github.io</div>
        </div>
      </div>
    </div>,
    { ...ogImageSize, fonts: await fonts }
  );

  // Copy into a plain ArrayBuffer-backed array, which Response accepts.
  return new Uint8Array(new Resvg(svg).render().asPng());
}
