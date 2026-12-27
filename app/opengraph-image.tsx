import { ImageResponse } from "next/og";

export const alt =
  "Zenvasol — Architectural Web Platforms, Mobile Apps & Custom ERP Studio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#090E1A",
          color: "#F1F5F9",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(94, 194, 168, 0.22), transparent 45%), radial-gradient(circle at 15% 85%, rgba(24, 34, 56, 0.9), transparent 50%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "13px",
                backgroundColor: "#10182B",
                border: "1.5px solid rgba(148, 163, 184, 0.28)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
                fontWeight: 700,
                color: "#5EC2A8",
              }}
            >
              Z
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "28px", fontWeight: 700, letterSpacing: "-0.04em" }}>
                Zenvasol
              </span>
              <span
                style={{
                  fontSize: "13px",
                  letterSpacing: "0.2em",
                  color: "#94A3B8",
                  textTransform: "uppercase",
                }}
              >
                Systems Engineering Studio
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              borderRadius: "999px",
              border: "1px solid rgba(94, 194, 168, 0.35)",
              backgroundColor: "rgba(94, 194, 168, 0.12)",
              padding: "10px 18px",
              fontSize: "14px",
              letterSpacing: "0.14em",
              color: "#5EC2A8",
              textTransform: "uppercase",
            }}
          >
            SYSTEM STATUS: AVAILABLE
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "920px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
            }}
          >
            Architectural software for Web, Mobile & Custom ERP operations.
          </div>
          <div style={{ fontSize: "24px", color: "#94A3B8", lineHeight: 1.4 }}>
            High-velocity web platforms, offline-first mobile apps, and custom
            ERP cores engineered with zero bloat.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(148, 163, 184, 0.18)",
            paddingTop: "24px",
            fontSize: "16px",
            letterSpacing: "0.14em",
            color: "#94A3B8",
            textTransform: "uppercase",
          }}
        >
          <span>Web Platforms</span>
          <span>Mobile Apps</span>
          <span>Custom ERPs</span>
          <span style={{ color: "#5EC2A8" }}>ZENVASOL.COM</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

