import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0c0a12",
          borderRadius: 24,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "4px solid #e879f9",
          color: "#faf5ff",
          fontSize: 72,
          fontFamily: "serif",
          fontWeight: 600,
        }}
      >
        M
      </div>
    ),
    { ...size }
  );
}
