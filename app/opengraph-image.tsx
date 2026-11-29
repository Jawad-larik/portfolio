import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#05101f", color: "#f4f7fb" }}>
        <div style={{ fontSize: 34, color: "#f25c05", letterSpacing: 2 }}>BSIT STUDENT | PYTHON & AI DEVELOPER</div>
        <div style={{ fontSize: 88, fontWeight: 800, marginTop: 24, lineHeight: 1.05 }}>Muhammad</div>
        <div style={{ fontSize: 88, fontWeight: 800, color: "#f25c05", lineHeight: 1.05 }}>Jawad Larik</div>
        <div style={{ fontSize: 30, color: "#a7b4c8", marginTop: 32 }}>Practical software, automation and data-driven applications</div>
      </div>
    ),
    size
  );
}
