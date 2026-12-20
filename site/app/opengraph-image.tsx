import { ImageResponse } from "next/og";
import { getSettings } from "@/lib/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Courir pour plus que soi.";

export default async function OG() {
  const s = await getSettings();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#102E25", padding: 72, color: "#F5F5EF", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", fontSize: 36, fontWeight: 900, letterSpacing: 2 }}>{s.name}</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 112, fontWeight: 900, lineHeight: 0.9, textTransform: "uppercase" }}>
          <span>Courir pour</span>
          <span style={{ color: "#C5F82A" }}>plus que soi.</span>
        </div>
        <div style={{ display: "flex", fontSize: 26, opacity: 0.7 }}>Running &amp; ramassage de déchets — {s.city}</div>
      </div>
    ),
    size,
  );
}
