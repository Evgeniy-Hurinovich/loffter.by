import { ImageResponse } from "next/og";

export const alt = "LOFFTER.BY — мебель лофт на заказ. Металл и дерево. Беларусь.";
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
          background: "#0A0A0A",
          color: "#F4F1EA",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 36,
            border: "1px solid rgba(196, 165, 116, 0.45)",
            display: "flex",
          }}
        />
        <div
          style={{
            display: "flex",
            width: "38%",
            height: "100%",
            alignItems: "center",
            justifyContent: "center",
            color: "#C4A574",
            fontSize: 320,
            fontWeight: 700,
            letterSpacing: "-0.08em",
            lineHeight: 1,
          }}
        >
          L
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            width: "62%",
            paddingRight: 72,
          }}
        >
          <div
            style={{
              display: "flex",
              color: "#C4A574",
              fontSize: 22,
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              marginBottom: 18,
            }}
          >
            МЕБЕЛЬ НА ЗАКАЗ
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 72,
              fontWeight: 700,
              letterSpacing: "0.08em",
              lineHeight: 1,
            }}
          >
            LOFFTER.BY
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: 28,
              color: "rgba(244, 241, 234, 0.78)",
              lineHeight: 1.35,
              maxWidth: 620,
            }}
          >
            Мебель Loft · ворота и заборы · сварка металлоконструкций
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 36,
              color: "#C4A574",
              fontSize: 24,
              letterSpacing: "0.08em",
            }}
          >
            Металл + дерево · Беларусь
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
