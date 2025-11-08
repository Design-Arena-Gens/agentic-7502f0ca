import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background:
            "radial-gradient(circle at 20% 20%, #d6f0ff 0%, rgba(214,240,255,0) 45%), radial-gradient(circle at 80% 30%, #f5d9ff 0%, rgba(245,217,255,0) 55%), linear-gradient(135deg, #0f172a 0%, #111827 55%, #312e81 100%)",
          color: "white",
          fontFamily: "Geist Sans, Geist, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: "32px",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#a5f3fc",
          }}
        >
          <div
            style={{
              width: "16px",
              height: "16px",
              borderRadius: "999px",
              background:
                "linear-gradient(135deg, rgba(45,212,191,0.9), rgba(59,130,246,0.9))",
            }}
          />
          Mirmbrema
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <h1
            style={{
              fontSize: "84px",
              lineHeight: 1.05,
              fontWeight: 600,
              maxWidth: "880px",
            }}
          >
            Immersive brand ecosystems for the post-interface era.
          </h1>
          <p
            style={{
              fontSize: "32px",
              maxWidth: "720px",
              opacity: 0.74,
              lineHeight: 1.4,
            }}
          >
            Narrative choreography, spatial identity, and adaptive experience
            systems designed for teams building what comes next.
          </p>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "24px",
            opacity: 0.78,
          }}
        >
          <span>2025 Edition</span>
          <span>Mirmbrema Lab</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
