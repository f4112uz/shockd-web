import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "shockd | Panduan Hak PHK, Kalkulator Pesangon UU 27/2026 & CV ATS";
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
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          backgroundColor: "#F4F2EC",
          color: "#141413",
          border: "12px solid #141413",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                backgroundColor: "#E63900",
                color: "#FFFFFF",
                fontSize: "28px",
                fontWeight: 800,
                padding: "10px 22px",
                borderRadius: "12px",
                letterSpacing: "-0.02em",
              }}
            >
              shockd
            </div>
            <div style={{ fontSize: "22px", fontWeight: 700, color: "#57534E" }}>
              shockd.vercel.app
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#141413",
              color: "#F4F2EC",
              fontSize: "18px",
              fontWeight: 700,
              padding: "10px 20px",
              borderRadius: "999px",
            }}
          >
            UU No. 27/2026 & PP 35/2021
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "980px" }}>
          <div
            style={{
              fontSize: "72px",
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            Kena layoff? Jangan panik, ambil kendali.
          </div>
          <div style={{ fontSize: "28px", fontWeight: 500, color: "#44403C", lineHeight: 1.35 }}>
            Kalkulator pesangon &amp; PKWT, simulasi dana darurat, draf surat bipartit, CV ATS instan, dan ruang Spill aja! anonim.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #D6D3CD",
            paddingTop: "22px",
            fontSize: "20px",
            fontWeight: 700,
            color: "#141413",
          }}
        >
          <div style={{ display: "flex", gap: "24px" }}>
            <span>100% Gratis</span>
            <span style={{ color: "#E63900" }}>•</span>
            <span>Privasi di Browser</span>
            <span style={{ color: "#E63900" }}>•</span>
            <span>Anti-Doxing</span>
          </div>
          <div style={{ color: "#E63900" }}>shockd.vercel.app</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
