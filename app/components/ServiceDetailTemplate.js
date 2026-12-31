import Link from "next/link";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import JsonLd from "./JsonLd";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://aegiswing.com";

export default function ServiceDetailTemplate({
  slug,
  serviceCode,
  eyebrow,
  titleLead,
  titleAccent,
  subtitle,
  standards = [],
  testAreas = [],
  deliverables = [],
}) {
  const fullTitle = `${titleLead} ${titleAccent}`.replace(/\.$/, "");

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: fullTitle,
    serviceType: eyebrow,
    description: subtitle,
    provider: {
      "@type": "Organization",
      name: "Aegis Wing Security Solutions",
      url: SITE_URL,
      email: "contact@aegiswing.com",
    },
    areaServed: "Worldwide",
    url: `${SITE_URL}/services/${slug}`,
  };

  return (
    <main className="page-shell">
      <JsonLd data={serviceSchema} />
      <SiteHeader />

      {/* Hero */}
      <section
        style={{
          position: "relative",
          maxWidth: "1120px",
          margin: "0 auto",
          padding: "136px 24px 56px",
          overflow: "hidden",
        }}
      >
        <div className="hero-aurora" aria-hidden="true" />
        <div style={{ position: "relative", zIndex: 1 }}>
          <Link
            href="/#vapt"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "13px",
              fontWeight: 500,
              color: "#8f99aa",
              textDecoration: "none",
              marginBottom: "24px",
            }}
          >
            ← Back to Offensive Security Practice
          </Link>

          <span className="practice-explorer-eyebrow">{eyebrow}</span>

          <h1
            style={{
              fontSize: "clamp(34px, 4.4vw, 54px)",
              fontWeight: 600,
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
              color: "#f5f7fa",
              margin: "0 0 18px",
              maxWidth: "24ch",
              textWrap: "balance",
            }}
          >
            {fullTitle}
          </h1>

          <p
            style={{
              fontSize: "16.5px",
              lineHeight: 1.65,
              color: "#9aa3b2",
              maxWidth: "64ch",
              margin: "0 0 28px",
            }}
          >
            {subtitle}
          </p>

          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "center" }}>
            <Link href={`/request-assessment?service=${serviceCode}`} className="btn-3d-lime">
              <span>Request {titleLead} Scope</span>
              <span className="arrow-nudge-icon">→</span>
            </Link>
            <a
              href="/aegis-wing-security-solutions-corporate-deck.pdf"
              download
              className="btn-3d-glass"
            >
              Download Corporate Deck ↓
            </a>
            <Link
              href="/standards"
              style={{
                fontSize: "13.5px",
                fontWeight: 500,
                color: "#9aa3b2",
                textDecoration: "underline",
                textUnderlineOffset: "4px",
                marginLeft: "4px",
              }}
            >
              View Standards Directory →
            </Link>
          </div>

          {standards.length > 0 && (
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "28px" }}>
              {standards.map((std) => (
                <span
                  key={std}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "7px",
                    padding: "7px 14px",
                    borderRadius: "999px",
                    fontSize: "11.5px",
                    fontWeight: 600,
                    letterSpacing: "0.06em",
                    background: "rgba(255, 255, 255, 0.03)",
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                    color: "#cbd5e1",
                  }}
                >
                  <span
                    style={{
                      width: "5px",
                      height: "5px",
                      borderRadius: "50%",
                      background: "#3b82f6",
                      flexShrink: 0,
                    }}
                    aria-hidden="true"
                  />
                  {std}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Architectural 2-Column Coverage & Deliverables */}
      <section style={{ maxWidth: "1120px", margin: "0 auto 56px", padding: "0 24px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "24px",
          }}
        >
          <div
            style={{
              background: "#0a0c10",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "14px",
              padding: "32px",
            }}
          >
            <span className="practice-explorer-eyebrow" style={{ marginBottom: "10px" }}>
              01 · Hybrid VA/PT Coverage
            </span>
            <h2
              style={{
                fontSize: "22px",
                fontWeight: 600,
                color: "#f5f7fa",
                margin: "0 0 18px",
                letterSpacing: "-0.02em",
              }}
            >
              What We Assess
            </h2>
            <ul
              style={{
                margin: 0,
                paddingLeft: "18px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                color: "#a8b2c2",
                lineHeight: 1.6,
                fontSize: "14.5px",
              }}
            >
              {testAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>

          <div
            style={{
              background: "#0a0c10",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "14px",
              padding: "32px",
            }}
          >
            <span className="practice-explorer-eyebrow" style={{ marginBottom: "10px" }}>
              02 · Execution &amp; Deliverables
            </span>
            <h2
              style={{
                fontSize: "22px",
                fontWeight: 600,
                color: "#f5f7fa",
                margin: "0 0 18px",
                letterSpacing: "-0.02em",
              }}
            >
              What Your Team Receives
            </h2>
            <ul
              style={{
                margin: 0,
                paddingLeft: "18px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                color: "#a8b2c2",
                lineHeight: 1.6,
                fontSize: "14.5px",
              }}
            >
              {deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Bottom Scoping CTA */}
      <section style={{ maxWidth: "1120px", margin: "0 auto", padding: "0 24px 84px" }}>
        <div
          style={{
            background: "#0a0c10",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: "14px",
            padding: "36px 32px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "24px",
            flexWrap: "wrap",
          }}
        >
          <div style={{ maxWidth: "600px" }}>
            <span className="practice-explorer-eyebrow" style={{ marginBottom: "8px" }}>
              Authorized Engagement
            </span>
            <h2
              style={{
                fontSize: "clamp(22px, 2.4vw, 28px)",
                fontWeight: 600,
                color: "#f5f7fa",
                margin: "0 0 8px",
                letterSpacing: "-0.02em",
              }}
            >
              Ready to scope your assessment?
            </h2>
            <p
              style={{
                color: "#9aa3b2",
                fontSize: "14.5px",
                margin: 0,
                lineHeight: 1.6,
              }}
            >
              All testing is strictly conducted after written authorization, agreed scope, and signed Rules of Engagement. Share your timeline for a realistic scoping plan.
            </p>
          </div>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
            <Link href={`/request-assessment?service=${serviceCode}`} className="btn-3d-lime">
              <span>Start Scoping</span>
              <span className="arrow-nudge-icon">→</span>
            </Link>
            <a href="mailto:contact@aegiswing.com" className="btn-3d-glass">
              contact@aegiswing.com
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
