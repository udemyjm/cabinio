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
          background: "#faf6ef",
          color: "#2a221d",
          padding: 80,
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ fontSize: 44, display: "flex" }}>Cabinio</div>
        <div style={{ fontSize: 76, lineHeight: 1.08, display: "flex", maxWidth: 980 }}>
          Votre rendez-vous terminé, votre compte rendu déjà écrit.
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, color: "#2b6a54" }}>
          <div style={{ width: 56, height: 14, background: "#f6dd8a", display: "flex" }} />
          Pour avocats et experts-comptables
        </div>
      </div>
    ),
    size,
  );
}
