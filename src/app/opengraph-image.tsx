import { ImageResponse } from "next/og";

export const runtime = "edge";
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
          position: "relative",
        }}
      >
        {/* Grid background */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(178,34,34,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(178,34,34,0.06) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Red glow */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 500,
            height: 500,
            borderRadius: "50%",
            background: "rgba(178, 34, 34, 0.12)",
            filter: "blur(100px)",
          }}
        />

        {/* Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1,
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline" }}>
            <span
              style={{
                fontSize: 120,
                fontWeight: 800,
                color: "#FAFAFA",
                letterSpacing: "-0.05em",
                lineHeight: 1,
              }}
            >
              VYRA
            </span>
            <span
              style={{
                fontSize: 120,
                fontWeight: 800,
                color: "#B22222",
                letterSpacing: "-0.05em",
                lineHeight: 1,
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
              textTransform: "uppercase" as const,
              fontFamily: "monospace",
            }}
          >
            Autonomous Driving Vehicle
          </div>

          <div
            style={{
              display: "flex",
              gap: 16,
              marginTop: 32,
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
              ₹3,25,000
            </span>
          </div>

          <div
            style={{
              fontSize: 14,
              color: "#737373",
              marginTop: 24,
            }}
          >
            Built by two teenagers. 8 months. No GPU. No cloud. Just ARM.
          </div>
        </div>

        {/* Corner accents */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 80,
            height: 1,
            background: "linear-gradient(to right, rgba(178,34,34,0.6), transparent)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1,
            height: 80,
            background: "linear-gradient(to bottom, rgba(178,34,34,0.6), transparent)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            right: 0,
            width: 80,
            height: 1,
            background: "linear-gradient(to left, rgba(178,34,34,0.6), transparent)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            right: 0,
            width: 1,
            height: 80,
            background: "linear-gradient(to top, rgba(178,34,34,0.6), transparent)",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
