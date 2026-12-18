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
  accentClass = "text-lime-cobalt",
  subtitle,
  icon = "🛡",
  iconVariant = "cobalt",
  standards = [],
  testAreas = [],
  deliverables = [],
}) {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${titleLead} ${titleAccent}`,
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

      <section className="service-hero">
        <div style={{ display: "flex", alignItems: "center", gap: "18px", marginBottom: "22px", flexWrap: "wrap" }}>
          <div className={iconVariant === "lime" ? "icon-3d-lime shake-on-hover" : "icon-3d-cobalt shake-on-hover"}>
            <span aria-hidden="true">{icon}</span>
          </div>
          <span
            style={{
              font: "700 12px/1 var(--mono)",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#60a5fa",
            }}
          >
            {eyebrow}
          </span>
        </div>

        <h1
          className="mask-reveal"
          style={{
            fontSize: "clamp(38px, 5.2vw, 64px)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 1.06,
            margin: "0 0 20px",
            maxWidth: "900px",
          }}
        >
          <span>{titleLead} </span>
          <span className={accentClass}>{titleAccent}</span>
        </h1>

        <p
          className="mask-reveal mask-reveal-delay-1"
          style={{
            fontSize: "clamp(16px, 1.5vw, 19px)",
            lineHeight: 1.65,
            color: "var(--text-secondary)",
            maxWidth: "740px",
            margin: "0 0 32px",
          }}
        >
          {subtitle}
        </p>

        <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "center" }}>
          <Link href={`/request-assessment?service=${serviceCode}`} className="btn-3d-lime">
            Request {titleLead} Scope →
          </Link>
          <a
            href="/aegis-wing-security-solutions-corporate-deck.pdf"
            download
            className="btn-3d-cobalt"
          >
            Download Corporate Deck ↓
          </a>
          <Link href="/standards" className="btn-3d-glass">
            View Full Standards Matrix
          </Link>
        </div>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "28px" }}>
          {standards.map((std) => (
            <span
              key={std}
              style={{
                padding: "7px 14px",
                borderRadius: "999px",
                font: "700 11px/1 var(--mono)",
                letterSpacing: "0.06em",
                background: "rgba(37, 99, 235, 0.16)",
                border: "1px solid rgba(59, 130, 246, 0.35)",
                color: "#b8ff00",
              }}
            >
              {std}
            </span>
          ))}
        </div>
      </section>

      <section className="service-grid-2">
        <div className="glossy-card" style={{ padding: "32px" }}>
          <div style={{ font: "700 11px/1 var(--mono)", letterSpacing: "0.12em", color: "#60a5fa", marginBottom: "10px" }}>
            01. TESTING COVERAGE
          </div>
          <h2 style={{ fontSize: "24px", fontWeight: 800, margin: "0 0 18px", letterSpacing: "-0.02em" }}>
            What We Assess Manually
          </h2>
          <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "12px", color: "#cbd5e1", lineHeight: 1.6, fontSize: "15px" }}>
            {testAreas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </div>

        <div className="glossy-card" style={{ padding: "32px" }}>
          <div style={{ font: "700 11px/1 var(--mono)", letterSpacing: "0.12em", color: "#b8ff00", marginBottom: "10px" }}>
            02. EXECUTION &amp; DELIVERY
          </div>
          <h2 style={{ fontSize: "24px", fontWeight: 800, margin: "0 0 18px", letterSpacing: "-0.02em" }}>
            What Your Team Receives
          </h2>
          <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "12px", color: "#cbd5e1", lineHeight: 1.6, fontSize: "15px" }}>
            {deliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section style={{ maxWidth: "1180px", margin: "0 auto", padding: "0 24px 84px" }}>
        <div className="glossy-card" style={{ padding: "36px", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(26px, 3.2vw, 38px)", fontWeight: 800, margin: "0 0 12px", letterSpacing: "-0.02em" }}>
            Ready to test with <span className="text-lime">manual precision</span>?
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "15px", maxWidth: "620px", margin: "0 auto 26px", lineHeight: 1.6 }}>
            All testing is strictly conducted after written authorization, agreed scope, and signed Rules of Engagement. Share your timeline for a realistic scoping plan.
          </p>
          <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href={`/request-assessment?service=${serviceCode}`} className="btn-3d-lime">
              Start Scoping →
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
