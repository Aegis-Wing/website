import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "Aegis Wing - Offensive Security & Engineering";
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
          padding: "72px 84px",
          background:
            "radial-gradient(circle at 80% 20%, rgba(37,99,235,0.34), transparent 52%), radial-gradient(circle at 18% 85%, rgba(184,255,0,0.18), transparent 48%), #050814",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "22px",
              fontWeight: 800,
              letterSpacing: "0.14em",
              color: "#b8ff00",
            }}
          >
            AEGIS WING SECURITY SOLUTIONS
          </div>
          <div
            style={{
              fontSize: "16px",
              color: "#94a3b8",
              letterSpacing: "0.12em",
            }}
          >
            WWW.AEGISWING.COM
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "74px",
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>
              Built by the{" "}
              <span style={{ color: "#3b82f6" }}>Next Gen.</span>
            </span>
            <span>
              Driven by{" "}
              <span style={{ color: "#b8ff00" }}>Reputation.</span>
            </span>
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#cbd5e1",
              maxWidth: "820px",
              lineHeight: 1.4,
            }}
          >
            Manual-precision VAPT for Web, API, Mobile, Cloud, and Source Code. Proof over promises. Zero shortcuts.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(148,163,184,0.22)",
            paddingTop: "24px",
            fontSize: "18px",
            fontWeight: 700,
            letterSpacing: "0.08em",
          }}
        >
          <span style={{ color: "#60a5fa" }}>OWASP TOP 10 &amp; ASVS</span>
          <span style={{ color: "#b8ff00" }}>OWASP MASVS &amp; API TOP 10</span>
          <span style={{ color: "#60a5fa" }}>NIST SP 800-115</span>
          <span style={{ color: "#b8ff00" }}>CIS BENCHMARKS</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
