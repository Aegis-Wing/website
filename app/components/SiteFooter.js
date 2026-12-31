"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const LINKEDIN_URL = "https://www.linkedin.com/company/aegiswing/";
const YOUTUBE_URL = "https://www.youtube.com/channel/UC6T93LhqqaGBNddoffc1fjQ";

export default function SiteFooter() {
  return (
    <div className="deloitte-footer-shell">
      <motion.footer
        className="deloitte-footer"
        id="footer"
        initial={{ opacity: 0, y: 72, scale: 0.985 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="deloitte-footer-handle" aria-hidden="true" />
        <h2 className="deloitte-footer-heading">Let&apos;s connect</h2>

      <div className="deloitte-footer-grid">
        {/* Column 1: Executive Primary Actions */}
        <div className="deloitte-primary-links">
          <Link href="/#contact">Get in touch</Link>
          <Link href="/request-assessment">Submit an RFP / Scope</Link>
          <Link href="/careers">Explore Careers</Link>
          <Link href="/about">Learn about Aegis</Link>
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
            <Link href="/standards">Standards &amp; Frameworks</Link>
          </nav>
        </div>

        {/* Column 4: Security Desk */}
        <div>
          <p className="deloitte-col-title">Security Desk</p>
          <div className="deloitte-sub-links">
            <a href="mailto:contact@aegiswing.com">contact@aegiswing.com</a>
            <a href="tel:+918870605474">+91 88706 05474</a>
            <a href="tel:+919220756569">+91 92207 56569</a>
            <span style={{ fontSize: "14px", color: "#9ca3af" }}>
              Chennai, Tamil Nadu, India
            </span>
          </div>
        </div>
      </div>

      <div className="deloitte-footer-bottom">
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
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
              © {new Date().getFullYear()} Aegis Wing Security Solutions. All rights reserved.
            </span>
          </div>
          <div style={{ display: "flex", gap: "18px", flexWrap: "wrap", fontSize: "12px", color: "#6b7280" }}>
            <Link href="/privacy" style={{ color: "#9ca3af" }}>Privacy Policy</Link>
            <Link href="/terms" style={{ color: "#9ca3af" }}>Terms of Service</Link>
            <Link href="/terms#disclosure" style={{ color: "#9ca3af" }}>Responsible Disclosure</Link>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "10px" }}>
          <span style={{ fontSize: "13px", color: "#e5e7eb", fontWeight: 400 }}>Follow us</span>
          <div className="deloitte-socials">
            {/* LinkedIn */}
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="Aegis Wing on LinkedIn" title="LinkedIn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
            {/* YouTube */}
            <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" aria-label="Aegis Wing on YouTube" title="YouTube">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M23.5 6.2a3.01 3.01 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.56A3.01 3.01 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3.01 3.01 0 0 0 2.12 2.14c1.88.56 9.38.56 9.38.56s7.5 0 9.38-.56a3.01 3.01 0 0 0 2.12-2.14A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
              </svg>
            </a>
            {/* Email (opens default mail app to contact@aegiswing.com) */}
            <a href="mailto:contact@aegiswing.com" aria-label="Email contact@aegiswing.com" title="Email contact@aegiswing.com">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>
            {/* Phone 1 (+91 88706 05474) */}
            <a href="tel:+918870605474" aria-label="Call +91 88706 05474" title="Call +91 88706 05474">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </a>
            {/* Phone 2 (+91 92207 56569) */}
            <a href="tel:+919220756569" aria-label="Call +91 92207 56569" title="Call +91 92207 56569">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </a>
          </div>
          <div style={{ display: "flex", gap: "12px", fontSize: "11px", color: "#6b7280", flexWrap: "wrap", justifyContent: "flex-end" }}>
            <a href="tel:+918870605474" style={{ color: "#9ca3af" }}>+91 88706 05474</a>
            <span>·</span>
            <a href="tel:+919220756569" style={{ color: "#9ca3af" }}>+91 92207 56569</a>
          </div>
        </div>
      </div>
      </motion.footer>
    </div>
  );
}
