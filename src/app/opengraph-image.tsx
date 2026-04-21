import { ImageResponse } from "next/og";

export const alt = "VYRA.ADV — 3rd Place at Robofest Gujarat 5.0";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0A0A0A",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex" }}>
          <span
            style={{
              fontSize: 120,
              fontWeight: 800,
              color: "#FAFAFA",
              letterSpacing: "-0.04em",
            }}
          >
            VYRA
          </span>
          <span
            style={{
              fontSize: 120,
              fontWeight: 800,
              color: "#B22222",
              letterSpacing: "-0.04em",
            }}
          >
            .ADV
          </span>
        </div>

        <div
          style={{
            fontSize: 18,
            color: "#737373",
            marginTop: 16,
            letterSpacing: "0.15em",
          }}
        >
          AUTONOMOUS DRIVING VEHICLE
        </div>

        <div
          style={{
            display: "flex",
            gap: 16,
            marginTop: 36,
          }}
        >
          <span
            style={{
              fontSize: 16,
              color: "#D4D4D4",
              padding: "8px 20px",
              border: "1px solid #262626",
              borderRadius: 999,
            }}
          >
            3rd Place
          </span>
          <span
            style={{
              fontSize: 16,
              color: "#D4D4D4",
              padding: "8px 20px",
              border: "1px solid #262626",
              borderRadius: 999,
            }}
          >
            Robofest Gujarat 5.0
          </span>
          <span
            style={{
              fontSize: 16,
              color: "#B22222",
              padding: "8px 20px",
              border: "1px solid rgba(178,34,34,0.4)",
              borderRadius: 999,
            }}
          >
            Rs. 3,25,000
          </span>
        </div>

        <div
          style={{
            fontSize: 14,
            color: "#737373",
            marginTop: 28,
          }}
        >
          Built by two teenagers. 8 months. No GPU. No cloud. Just ARM.
        </div>
      </div>
    ),
    { ...size }
  );
}
