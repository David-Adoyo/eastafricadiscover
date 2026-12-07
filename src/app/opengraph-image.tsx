import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.name} — safaris, gorilla treks and island escapes in East Africa`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function assets() {
  "use cache";
  const [photo, serif, serifItalic] = await Promise.all([
    readFile(join(process.cwd(), "public/images/og-base.jpg")),
    readFile(join(process.cwd(), "node_modules/@fontsource/dm-serif-display/files/dm-serif-display-latin-400-normal.woff")),
    readFile(join(process.cwd(), "node_modules/@fontsource/dm-serif-display/files/dm-serif-display-latin-400-italic.woff")),
  ]);
  return { bg: `data:image/jpeg;base64,${photo.toString("base64")}`, serif: new Uint8Array(serif), serifItalic: new Uint8Array(serifItalic) };
}

/** Default social-share image for every page without its own. */
export default async function Image() {
  const { bg, serif, serifItalic } = await assets();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", fontFamily: "DM Serif Display" }}>
        { }
        <img src={bg} width={1200} height={675} alt="" style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 675, objectFit: "cover" }} />
        <div style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, display: "flex", backgroundImage: "linear-gradient(to top, rgba(30,28,26,0.92) 0%, rgba(30,28,26,0.55) 45%, rgba(30,28,26,0.05) 100%)" }} />
        <div style={{ position: "absolute", left: 64, right: 64, bottom: 56, display: "flex", flexDirection: "column", color: "#FAF7F2" }}>
          <div style={{ fontSize: 28, letterSpacing: 1 }}>{site.name}</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 80, lineHeight: 1.05, marginTop: 12 }}>
            <span>Your East African</span>
            <div style={{ display: "flex" }}>
              <span style={{ fontStyle: "italic", marginRight: 20 }}>story</span>
              <span>starts here.</span>
            </div>
          </div>
          <div style={{ fontSize: 26, marginTop: 18, opacity: 0.85 }}>Kenya · Tanzania · Zanzibar · Uganda · Rwanda</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "DM Serif Display", data: serif.buffer as ArrayBuffer, style: "normal", weight: 400 },
        { name: "DM Serif Display", data: serifItalic.buffer as ArrayBuffer, style: "italic", weight: 400 },
      ],
    },
  );
}
