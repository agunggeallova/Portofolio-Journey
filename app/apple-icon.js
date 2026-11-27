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
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0d0d10",
          borderRadius: 40,
          border: "4px solid #2e2e36",
        }}
      >
        <svg width="112" height="112" viewBox="0 0 64 64" fill="none">
          <path d="M32 11L51 22L32 33L13 22L32 11Z" fill="#FFFFFF" />
          <path d="M13 22L32 33V53L13 42V22Z" fill="#52525B" />
          <path d="M51 22L32 33V53L51 42V22Z" fill="#B4B4BD" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
