import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

export default function TermsPage() {
  return (
    <main className="page-shell">
      <SiteHeader />
      <section style={{ maxWidth: "860px", margin: "140px auto 80px", padding: "0 24px" }}>
        <span className="form-section-tag">LEGAL &amp; GOVERNANCE</span>
        <h1
          className="mask-reveal"
          style={{
            fontSize: "clamp(34px, 4.8vw, 52px)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 1.08,
            margin: "14px 0 18px",
          }}
        >
          Terms of Service &amp; <span className="text-lime">Disclosure</span>
        </h1>
        <p style={{ color: "var(--text-muted)", font: "12px var(--mono)", marginBottom: "36px" }}>
          EFFECTIVE: 2026 · CONTACT: contact@aegiswing.com
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px", fontSize: "15px", lineHeight: 1.7, color: "#cbd5e1" }}>
          <div className="glossy-card" style={{ padding: "28px" }}>
            <h2 style={{ fontSize: "19px", fontWeight: 700, color: "#fff", margin: "0 0 10px" }}>
              1. Authorized Security Testing Only
            </h2>
            <p style={{ margin: 0 }}>
              Submitting a scoping inquiry through this website does not authorize penetration testing. All offensive security assessments conducted by Aegis Wing occur strictly after written authorization, agreed scope boundaries, and signed Rules of Engagement (RoE).
            </p>
          </div>

          <div className="glossy-card" style={{ padding: "28px" }}>
            <h2 style={{ fontSize: "19px", fontWeight: 700, color: "#fff", margin: "0 0 10px" }}>
              2. Confidentiality &amp; Data Handling
            </h2>
            <p style={{ margin: 0 }}>
              Please do not submit production credentials, API secrets, or sensitive vulnerability proofs via public web forms. Mutual non-disclosure agreements (NDAs) are executed prior to exchanging technical documentation or credentials over encrypted channels.
            </p>
          </div>

          <div className="glossy-card" id="disclosure" style={{ padding: "28px" }}>
            <h2 style={{ fontSize: "19px", fontWeight: 700, color: "#fff", margin: "0 0 10px" }}>
              3. Responsible Vulnerability Disclosure
            </h2>
            <p style={{ margin: 0 }}>
              If you believe you have discovered a security issue affecting <code style={{ color: "#b8ff00" }}>aegiswing.com</code>, please email{" "}
              <a href="mailto:contact@aegiswing.com" style={{ color: "#60a5fa", textDecoration: "underline" }}>
                contact@aegiswing.com
              </a>{" "}
              with reproduction steps and avoid accessing or modifying data belonging to others. Our machine-readable disclosure policy is published at{" "}
              <a href="/.well-known/security.txt" style={{ color: "#b8ff00", textDecoration: "underline" }}>
                /.well-known/security.txt
              </a>.
            </p>
          </div>

          <div className="glossy-card" style={{ padding: "28px" }}>
            <h2 style={{ fontSize: "19px", fontWeight: 700, color: "#fff", margin: "0 0 10px" }}>
              4. Methodology Reference Disclaimer
            </h2>
            <p style={{ margin: 0 }}>
              References to OWASP, NIST, CIS, CSA, CWE, CVSS, or WCAG indicate technical guidance used to inform engagements. Referencing a framework does not imply certification, accreditation, or guaranteed compliance.
            </p>
          </div>
        </div>

        <div style={{ marginTop: "40px", display: "flex", gap: "14px", flexWrap: "wrap" }}>
          <Link href="/request-assessment" className="btn-3d-lime">
            Request Scoping →
          </Link>
          <Link href="/privacy" className="btn-3d-glass">
            Privacy Policy
          </Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
