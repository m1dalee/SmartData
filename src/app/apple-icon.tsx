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
          background: "linear-gradient(120deg, #7FD4F0 0%, #9F8AFC 50%, #FF8A6C 100%)",
          borderRadius: 36,
          color: "#09090B",
          fontSize: 96,
          fontWeight: 800,
        }}
      >
        S
      </div>
    ),
    { ...size },
  );
}
