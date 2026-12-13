import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "Clarify";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 72,
          background: "#0a0a0a",
          color: "#fafafa",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
        }}
      >
        <div style={{ fontWeight: 700 }}>Clarify</div>
        <div style={{ fontSize: 28, color: "#a1a1aa" }}>Document Analysis & Q&A</div>
      </div>
    ),
    { ...size },
  );
}
