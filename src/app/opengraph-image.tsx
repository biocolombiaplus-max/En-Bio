import { ImageResponse } from "next/og";
import { BrandMark } from "@/components/BrandMark";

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
          <BrandMark size={216} />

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
