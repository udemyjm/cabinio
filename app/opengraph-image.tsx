import { ImageResponse } from "next/og";

export const alt = "Cabinio – Votre rendez-vous terminé, votre compte rendu déjà écrit.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f4f6f7",
          color: "#13222f",
          padding: 80,
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ fontSize: 44, display: "flex" }}>Cabinio</div>
        <div style={{ fontSize: 76, lineHeight: 1.08, display: "flex", maxWidth: 980 }}>
          Votre rendez-vous terminé, votre compte rendu déjà écrit.
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, color: "#1e5a4a" }}>
          <div style={{ width: 56, height: 14, background: "#f3e39a", display: "flex" }} />
          Pour avocats et experts-comptables
        </div>
      </div>
    ),
    size,
  );
}
