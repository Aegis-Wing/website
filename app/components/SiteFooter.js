import Link from "next/link";

export default function SiteFooter() {
  const linkedinUrl = process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/company/aegis-wing/";
  const xUrl = process.env.NEXT_PUBLIC_X_URL || "https://x.com/";

  return (
    <footer className="deloitte-footer" id="footer">
      <h2 className="deloitte-footer-heading">Let&apos;s connect</h2>

      <div className="deloitte-footer-grid">
        {/* Column 1: Executive Primary Actions */}
        <div className="deloitte-primary-links">
          <Link href="/#contact">Get in touch</Link>
          <Link href="/request-assessment">Submit an RFP / Scope</Link>
          <Link href="/standards">View methodologies</Link>
          <a href="/aegis-wing-security-solutions-corporate-deck.pdf" download>
            Download corporate deck
          </a>
        </div>

        {/* Column 2: Capabilities */}
        <div>
          <p className="deloitte-col-title">Capabilities</p>
          <nav className="deloitte-sub-links" aria-label="Security capabilities">
            <Link href="/services/web-vapt">Web Application VAPT</Link>
            <Link href="/services/api-security">API Security Testing</Link>
            <Link href="/services/mobile-vapt">Mobile Application VAPT</Link>
            <Link href="/services/cloud-security">Cloud Configuration Audits</Link>
            <Link href="/#vapt">Adversary Simulation</Link>
          </nav>
        </div>

        {/* Column 3: Legal & Governance */}
        <div>
          <p className="deloitte-col-title">Governance &amp; Legal</p>
          <nav className="deloitte-sub-links" aria-label="Legal and governance">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
            <Link href="/terms#disclosure">Responsible Disclosure</Link>
            <a href="/.well-known/security.txt">security.txt</a>
            <Link href="/standards">Standards &amp; Frameworks</Link>
          </nav>
        </div>

        {/* Column 4: Direct Contact */}
        <div>
          <p className="deloitte-col-title">Security Desk</p>
          <div className="deloitte-sub-links">
            <a href="mailto:contact@aegiswing.com">contact@aegiswing.com</a>
            <a href="tel:+918870605474">+91 88706 05474</a>
            <span style={{ fontSize: "14px", color: "#9ca3af" }}>
              Chennai, Tamil Nadu, India
            </span>
            <Link href="/request-assessment" style={{ color: "#60a5fa", marginTop: "4px" }}>
              Request NDA &amp; scoping →
            </Link>
          </div>
        </div>
      </div>

      <div className="deloitte-footer-bottom">
        <div style={{ display: "flex", alignItems: "center", gap: "18px", flexWrap: "wrap" }}>
          <Link className="brand" href="/" aria-label="Aegis Wing home" style={{ gap: "10px" }}>
            <img className="brand-mark-footer" src="/aegis-logo.png" alt="Aegis Wing" />
            <span
              style={{
                fontSize: "10px",
                fontWeight: 700,
                letterSpacing: "0.18em",
                color: "#9ca3af",
                paddingLeft: "10px",
                borderLeft: "1px solid rgba(255, 255, 255, 0.2)",
              }}
            >
              WING
            </span>
          </Link>
          <span style={{ fontSize: "12px", color: "#6b7280" }}>
            © {new Date().getFullYear()} Aegis Wing Security Solutions. All engagements require signed authorization.
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "10px" }}>
          <span style={{ fontSize: "13px", color: "#e5e7eb", fontWeight: 400 }}>Follow us</span>
          <div className="deloitte-socials">
            <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="Aegis Wing on LinkedIn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
            <a href={xUrl} target="_blank" rel="noopener noreferrer" aria-label="Aegis Wing on X">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a href="mailto:contact@aegiswing.com" aria-label="Email Aegis Wing">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>
            <a href="tel:+918870605474" aria-label="Call Aegis Wing">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
