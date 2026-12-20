import { ImageResponse } from "next/og";
import { readFile } from "fs/promises";
import path from "path";
import { getSettings } from "@/lib/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Courir pour plus que soi.";

export default async function OG() {
  const s = await getSettings();
  const mark = await readFile(path.join(process.cwd(), "public/brand/symbole-citron.svg"), "utf8");
  const markSrc = `data:image/svg+xml;base64,${Buffer.from(mark).toString("base64")}`;
  const anton = await readFile(path.join(process.cwd(), "assets/Anton-Regular.ttf"));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#102E25", padding: 72, color: "#F5F5EF", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 44, fontFamily: "Anton", letterSpacing: 1 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={markSrc} width={72} height={72} alt="" />
          <span style={{ transform: "skewX(-9deg)" }}>{s.name}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 150, fontFamily: "Anton", lineHeight: 1, textTransform: "uppercase" }}>
          <span>Courir pour</span>
          <span style={{ color: "#C5F82A" }}>plus que soi.</span>
        </div>
        <div style={{ display: "flex", fontSize: 26, opacity: 0.7 }}>Running &amp; ramassage de déchets — {s.city}</div>
      </div>
    ),
    { ...size, fonts: [{ name: "Anton", data: anton, style: "normal", weight: 400 }] },
  );
}
