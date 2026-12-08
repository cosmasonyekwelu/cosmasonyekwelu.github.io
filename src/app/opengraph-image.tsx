import { ImageResponse } from "next/og";

export const alt =
  "Cosmas Onyekwelu — Full-Stack Developer, AI Automation Specialist & OTC Trader";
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
          justifyContent: "space-between",
          backgroundColor: "#090B0E",
          color: "#F3F2ED",
          padding: "56px 64px",
          fontFamily: "sans-serif",
          border: "1px solid #232833",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #232833",
            paddingBottom: "24px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "6px",
                border: "2px solid #00E58B",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: "18px",
                color: "#00E58B",
              }}
            >
              CO
            </div>
            <span
              style={{
                fontSize: "18px",
                letterSpacing: "0.14em",
                color: "#9BA3B2",
              }}
            >
              COSMASONYEKWELU.COM
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "8px 16px",
              borderRadius: "999px",
              border: "1px solid rgba(0, 229, 139, 0.35)",
              backgroundColor: "rgba(0, 229, 139, 0.1)",
              color: "#00E58B",
              fontSize: "16px",
              fontWeight: 700,
            }}
          >
            DESK: OPEN · LAGOS (WAT)
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "74px",
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
            }}
          >
            Cosmas Onyekwelu
          </div>
          <div
            style={{
              fontSize: "30px",
              color: "#9BA3B2",
              maxWidth: "960px",
              lineHeight: 1.35,
            }}
          >
            Full-Stack Engineer (Backend-Leaning) · AI Automation Specialist ·
            OTC Crypto Trader
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #232833",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#767F90",
          }}
        >
          <span>CRMs · AI Agents & n8n · Trading Systems</span>
          <span style={{ color: "#00E58B", fontWeight: 700 }}>
            100 DAYS OF BUILDING WITH AI · JAN 2027
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
