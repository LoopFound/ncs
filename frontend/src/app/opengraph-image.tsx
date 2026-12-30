import { ImageResponse } from "next/og";

export const alt = "NCS Santhanam • Kanchipuram Silk";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#0B1B4D", border: "12px solid #C9A227", color: "#FAF7F0" }}>
        <div style={{ fontSize: 88, display: "flex" }}>NCS Santhanam</div>
        <div style={{ fontSize: 34, marginTop: 24, color: "#E5C158", display: "flex" }}>Kanchipuram Silk • Est. 1975</div>
      </div>
    ),
    size,
  );
}
