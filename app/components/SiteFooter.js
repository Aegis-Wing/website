import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer
      className="site-footer"
      style={{
        borderTop: "1px solid rgba(59, 130, 246, 0.2)",
        background: "linear-gradient(180deg, rgba(5, 8, 20, 0.4) 0%, rgba(3, 5, 13, 0.92) 100%)",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "8px",
          alignItems: "flex-start",
        }}
      >
        <Link className="brand" href="/" aria-label="Aegis Wing home" style={{ gap: "10px" }}>
          <img className="brand-mark-footer" src="/aegis-logo.png" alt="Aegis Wing" />
          <span
            style={{
              font: "800 10px/1 var(--mono)",
              letterSpacing: "0.18em",
              color: "#94a3b8",
              paddingLeft: "10px",
              borderLeft: "1px solid rgba(148, 163, 184, 0.28)",
            }}
          >
            WING
          </span>
        </Link>
        <span style={{ fontSize: "12px", color: "#94a3b8" }}>
          Aegis Wing · Built by the Next Gen. Driven by Reputation. · Chennai, India
        </span>
      </div>

      <div
        style={{
          display: "flex",
          gap: "18px",
          alignItems: "center",
          flexWrap: "wrap",
          fontSize: "13px",
        }}
      >
        <Link href="/services/web-vapt">Web VAPT</Link>
        <Link href="/services/api-security">API Security</Link>
        <Link href="/services/mobile-vapt">Mobile VAPT</Link>
        <Link href="/services/cloud-security">Cloud Audits</Link>
        <Link href="/standards">Standards</Link>
        <a
          href="/aegis-wing-security-solutions-corporate-deck.pdf"
          download
          style={{ color: "#b8ff00", fontWeight: 700 }}
        >
          Corporate Deck ↓
        </a>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <a href="/.well-known/security.txt">security.txt</a>
      </div>

      <div
        style={{
          display: "flex",
          gap: "16px",
          alignItems: "center",
          flexWrap: "wrap",
          fontSize: "13px",
        }}
      >
        <a href="tel:+918870605474" style={{ color: "#60a5fa", fontWeight: 600 }}>
          +91 88706 05474
        </a>
        <a
          href="mailto:contact@aegiswing.com"
          style={{ color: "#b8ff00", fontWeight: 700, textDecoration: "underline" }}
        >
          contact@aegiswing.com
        </a>
      </div>
    </footer>
  );
}
