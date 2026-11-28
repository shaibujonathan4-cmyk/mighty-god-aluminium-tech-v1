import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#080808",
          color: "#d4af37",
          fontSize: 34,
          fontWeight: 800,
          borderRadius: 12,
          border: "3px solid #d4af37",
        }}
      >
        MG
      </div>
    ),
    { ...size }
  );
}
