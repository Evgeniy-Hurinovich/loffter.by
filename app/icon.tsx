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
          background: "#0A0A0A",
          color: "#C4A574",
          fontSize: 21,
          fontWeight: 700,
          letterSpacing: "-0.06em",
          border: "2px solid #C4A574",
        }}
      >
        L
      </div>
    ),
    { ...size },
  );
}
