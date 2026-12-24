import { ImageResponse } from "next/og";

export const alt = "Orbit — local agents, native desktop, zero Docker";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#07090d",
          color: "#eef3f8",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 999,
              border: "2px solid #7dd3fc",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: 8, height: 8, borderRadius: 999, background: "#7dd3fc" }} />
          </div>
          <div style={{ fontSize: 28, letterSpacing: 4, textTransform: "uppercase", color: "#7dd3fc" }}>
            Orbit v1.0
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 72, lineHeight: 1.05, maxWidth: 900 }}>Your agents live on this machine.</div>
          <div style={{ fontSize: 28, color: "#9aa8b8", maxWidth: 860 }}>
            Native Tauri shell · local agentd daemon · zero Docker
          </div>
        </div>
      </div>
    ),
    size,
  );
}
