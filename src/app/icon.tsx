import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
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
          background: "linear-gradient(120deg, #7FD4F0 0%, #9F8AFC 50%, #FF8A6C 100%)",
          borderRadius: 8,
          color: "#09090B",
          fontSize: 20,
          fontWeight: 800,
        }}
      >
        S
      </div>
    ),
    { ...size },
  );
}
