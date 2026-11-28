import { ImageResponse } from "next/og";

export const alt = "Mighty God Aluminium Tech";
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
          justifyContent: "center",
          padding: "0 90px",
          background: "linear-gradient(135deg, #0a1727 0%, #080808 70%)",
          color: "#ffffff",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 110,
            height: 110,
            border: "4px solid #d4af37",
            color: "#d4af37",
            fontSize: 60,
            fontWeight: 800,
          }}
        >
          MG
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 40,
            fontSize: 96,
            fontWeight: 800,
            letterSpacing: -2,
            textTransform: "uppercase",
          }}
        >
          Mighty God
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 96,
            fontWeight: 800,
            letterSpacing: -2,
            textTransform: "uppercase",
            color: "#d4af37",
          }}
        >
          Aluminium Tech
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 30,
            fontSize: 36,
            color: "#c8c8c8",
          }}
        >
          Aluminium & Glass Fabrication and Installation
        </div>
      </div>
    ),
    { ...size }
  );
}
