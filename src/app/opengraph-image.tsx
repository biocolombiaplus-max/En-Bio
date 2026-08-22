import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          background: "linear-gradient(135deg, #1b0938 0%, #3b1370 30%, #7c2fe0 65%, #c026d3 100%)",
        }}
      >
        {/* resplandor suave detrás de la marca */}
        <div
          style={{
            position: "absolute",
            width: 620,
            height: 620,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(230,102,212,0.55) 0%, rgba(230,102,212,0) 70%)",
            filter: "blur(10px)",
          }}
        />

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <svg width="216" height="216" viewBox="0 0 40 40" fill="none">
            <rect width="40" height="40" rx="11" fill="url(#g)" />
            <path
              d="M9.5 21.2 15 26.7 20.5 21.2"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={0.35}
            />
            <path
              d="M11.5 20 16 24.5 29 11.5"
              stroke="white"
              strokeWidth="3.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <defs>
              <linearGradient id="g" x1="2" y1="2" x2="38" y2="38" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#e766d4" />
              </linearGradient>
            </defs>
          </svg>

          <div
            style={{
              display: "flex",
              marginTop: 36,
              fontSize: 108,
              fontWeight: 800,
              letterSpacing: -3,
            }}
          >
            <span style={{ color: "#ffffff" }}>En-</span>
            <span style={{ color: "#f0abfc" }}>Bio</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
