import { ImageResponse } from "next/og";

export const alt = "Wheel — Your whole Mac, one gesture.";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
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
          position: "relative",
          background:
            "radial-gradient(ellipse 65% 58% at 50% 88%, rgba(255,107,26,0.42), rgba(7,8,11,1) 68%), #07080B",
          color: "#F3F4F6",
          fontFamily: "Inter, system-ui, sans-serif",
        }}
      >
        {/* Glowing curved horizon wheel arc */}
        <div
          style={{
            position: "absolute",
            bottom: -540,
            left: "50%",
            width: 820,
            height: 820,
            marginLeft: -410,
            borderRadius: "9999px",
            border: "3px solid rgba(255,154,60,0.6)",
            boxShadow: "0 -24px 90px rgba(255,107,26,0.4)",
            background: "radial-gradient(circle at 50% 0%, rgba(255,107,26,0.22), #07080B 48%)",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "8px 20px",
            borderRadius: 999,
            border: "1px solid rgba(255,107,26,0.45)",
            background: "rgba(255,107,26,0.14)",
            color: "#FF9A3C",
            fontSize: 20,
            fontWeight: 600,
            marginBottom: 26,
          }}
        >
          Wheel for macOS
        </div>

        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            letterSpacing: "-0.04em",
            textAlign: "center",
            lineHeight: 1.05,
            maxWidth: 920,
          }}
        >
          Your whole Mac, one gesture.
        </div>

        <div
          style={{
            marginTop: 22,
            fontSize: 26,
            color: "#9CA3AF",
            textAlign: "center",
            maxWidth: 760,
          }}
        >
          Per-app radial wheels, flows, clipboard ring, live OBS control, and free packs.
        </div>
      </div>
    ),
    { ...size },
  );
}
