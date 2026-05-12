import { ImageResponse } from "next/og";

export const alt = "DUI Sports — Viste como entrenas";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0a0a0a",
          color: "#f5f5f5",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          fontFamily: "Impact, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: "12px" }}>
          <span
            style={{
              fontSize: "84px",
              fontWeight: 900,
              color: "#a3ff12",
              letterSpacing: "-2px",
            }}
          >
            DUI
          </span>
          <span style={{ fontSize: "64px", color: "#262626" }}>/</span>
          <span
            style={{
              fontSize: "72px",
              color: "#f5f5f5",
              letterSpacing: "8px",
            }}
          >
            SPORTS
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <span
            style={{
              fontSize: "32px",
              color: "#a3ff12",
              letterSpacing: "6px",
            }}
          >
            NEW DROP · 2026
          </span>
          <span
            style={{
              fontSize: "120px",
              fontWeight: 900,
              lineHeight: 1,
              textTransform: "uppercase",
            }}
          >
            Viste como
          </span>
          <span
            style={{
              fontSize: "120px",
              fontWeight: 900,
              lineHeight: 1,
              textTransform: "uppercase",
              color: "#a3ff12",
            }}
          >
            entrenas.
          </span>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "22px",
            color: "#8a8a8a",
            letterSpacing: "4px",
          }}
        >
          <span>STREETWEAR + GYMWEAR</span>
          <span>ENVÍOS A CDMX · PUEBLA</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
