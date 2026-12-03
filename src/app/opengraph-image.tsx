import { ImageResponse } from "next/og";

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
          alignItems: "center",
          justifyContent: "space-between",
          padding: "72px 84px",
          background:
            "linear-gradient(135deg, #170636 0%, #2e1065 48%, #4c1d95 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: "740px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "8px 18px",
              borderRadius: "999px",
              background: "rgba(192, 132, 252, 0.18)",
              border: "1px solid rgba(216, 180, 254, 0.35)",
              color: "#e9d5ff",
              fontSize: "20px",
              fontWeight: 700,
              marginBottom: "24px",
              alignSelf: "flex-start",
            }}
          >
            NEXT-GEN NCLEX-RN &amp; NCLEX-PN PREP
          </div>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              marginBottom: "18px",
            }}
          >
            NurseFord
          </div>
          <div
            style={{
              fontSize: "30px",
              color: "#ddd6fe",
              lineHeight: 1.35,
              marginBottom: "30px",
            }}
          >
            Next-Gen NGN Q-Banks, Adaptive CAT Simulators &amp; Clinical
            Readiness Predictors
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "22px",
              fontWeight: 700,
              color: "#38bdf8",
            }}
          >
            nurseford.com
          </div>
        </div>

        <div
          style={{
            width: "260px",
            height: "260px",
            borderRadius: "64px",
            background: "linear-gradient(135deg, #3b0764 0%, #170636 100%)",
            border: "4px solid rgba(168, 85, 247, 0.65)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 24px 60px rgba(0, 0, 0, 0.45)",
          }}
        >
          <div
            style={{
              fontSize: "128px",
              fontWeight: 800,
              color: "#ffffff",
              lineHeight: 1,
            }}
          >
            +
          </div>
          <div
            style={{
              fontSize: "22px",
              fontWeight: 700,
              color: "#38bdf8",
              letterSpacing: "0.18em",
              marginTop: "6px",
            }}
          >
            NCLEX
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
