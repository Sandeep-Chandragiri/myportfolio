import { ImageResponse } from "next/og";
import { portfolioData } from "@/data/portfolio";

export const alt = `${portfolioData.profile.fullName} — Developer Portfolio`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const { profile } = portfolioData;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          backgroundColor: "#090A0F",
          color: "#F5F3EE",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "12px",
                border: "2px solid rgba(190, 242, 100, 0.55)",
                backgroundColor: "rgba(190, 242, 100, 0.12)",
                color: "#BEF264",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "22px",
                fontWeight: 700,
              }}
            >
              {profile.monogram}
            </div>
            <div style={{ fontSize: "24px", fontWeight: 600 }}>
              {profile.wordmark}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(190, 242, 100, 0.35)",
              backgroundColor: "rgba(190, 242, 100, 0.1)",
              color: "#BEF264",
              fontSize: "18px",
            }}
          >
            {`${profile.university} · ${profile.expectedGraduation}`}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
            }}
          >
            {profile.fullName}
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#A1A6B3",
              maxWidth: "920px",
              lineHeight: 1.4,
            }}
          >
            {profile.title}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#A1A6B3",
          }}
        >
          <div style={{ display: "flex" }}>{`AI & Data Science · CGPA ${profile.cgpa}`}</div>
          <div style={{ display: "flex", color: "#BEF264" }}>{profile.email}</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
