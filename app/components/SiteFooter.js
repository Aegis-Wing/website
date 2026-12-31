"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const LINKEDIN_URL = "https://www.linkedin.com/company/aegiswing/";
const YOUTUBE_URL = "https://www.youtube.com/channel/UC6T93LhqqaGBNddoffc1fjQ";

export default function SiteFooter() {
  const [open, setOpen] = useState(false);
  const [dismissedAtBottom, setDismissedAtBottom] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        setDismissedAtBottom(true);
      }
    };

    const onScroll = () => {
      const distanceFromBottom =
        document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);

      if (distanceFromBottom <= 20) {
        if (!dismissedAtBottom) {
          setOpen(true);
        }
      } else if (distanceFromBottom > 32) {
        // Immediately drop away when scrolling up
        setOpen(false);
        if (distanceFromBottom > 100) {
          setDismissedAtBottom(false);
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, [dismissedAtBottom]);

  const handleClose = () => {
    setOpen(false);
    setDismissedAtBottom(true);
  };

  return (
    <>
      {/* Slim docked bottom glass bar (never adds an extra page to scroll) */}
      <div className="glass-footer-dock">
        <div className="glass-footer-dock-inner">
          <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
            <span style={{ fontSize: "12px", color: "#9ca3af" }}>
              © {new Date().getFullYear()} Aegis Wing Security Solutions. All rights reserved.
            </span>
          </div>
          <button
            type="button"
            className="glass-footer-trigger"
            onClick={() => {
              if (open) {
                handleClose();
              } else {
                setDismissedAtBottom(false);
                setOpen(true);
              }
            }}
            aria-expanded={open}
            aria-controls="aegis-connect-sheet"
          >
            <span>Let&apos;s connect</span>
            <span style={{ fontSize: "12px", opacity: 0.8 }}>{open ? "↓" : "↑"}</span>
          </button>
        </div>
      </div>

      {/* Dark translucent smoked-glass overlay rising smoothly from the bottom over the final page */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="glass-footer-scrim"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] } }}
              exit={{ opacity: 0, transition: { duration: 0.2, ease: [0.4, 0, 1, 1] } }}
              onClick={handleClose}
              aria-hidden="true"
            />

            <motion.footer
              id="aegis-connect-sheet"
              className="glass-footer-overlay"
              role="dialog"
              aria-label="Let's connect"
              initial={{ y: "100%", opacity: 0 }}
              animate={{
                y: "0%",
                opacity: 1,
                transition: { duration: 1.45, ease: [0.16, 1, 0.3, 1] },
              }}
              exit={{
                y: "100%",
                opacity: 0,
                transition: { duration: 0.22, ease: [0.4, 0, 1, 1] },
              }}
            >
              <motion.div
                className="glass-footer-overlay-inner"
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.85, delay: 0.24, ease: [0.16, 1, 0.3, 1] },
                }}
                exit={{
                  opacity: 0,
                  y: 8,
                  transition: { duration: 0.16, ease: "easeIn" },
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "28px" }}>
                  <h2 className="deloitte-footer-heading" style={{ margin: 0 }}>
                    Let&apos;s connect
                  </h2>
                  <button
                    type="button"
                    className="glass-footer-close"
                    onClick={handleClose}
                    aria-label="Close connect panel"
                  >
                    Close ✕
                  </button>
                </div>

                <div className="deloitte-footer-grid">
                  {/* Column 1: Executive Primary Actions */}
                  <div className="deloitte-primary-links">
                    <Link href="/#contact" onClick={() => setOpen(false)}>Get in touch</Link>
                    <Link href="/request-assessment" onClick={() => setOpen(false)}>Submit an RFP / Scope</Link>
                    <Link href="/careers" onClick={() => setOpen(false)}>Explore Careers</Link>
                    <Link href="/about" onClick={() => setOpen(false)}>Learn about Aegis</Link>
                    <a href="/aegis-wing-security-solutions-corporate-deck.pdf" download>
                      Download corporate deck
                    </a>
                  </div>

                  {/* Column 2: Capabilities */}
                  <div>
                    <p className="deloitte-col-title">Capabilities</p>
                    <nav className="deloitte-sub-links" aria-label="Security capabilities">
                      <Link href="/services/web-vapt" onClick={() => setOpen(false)}>Web Application VAPT</Link>
                      <Link href="/services/api-security" onClick={() => setOpen(false)}>API Security Testing</Link>
                      <Link href="/services/mobile-vapt" onClick={() => setOpen(false)}>Mobile Application VAPT</Link>
                      <Link href="/services/cloud-security" onClick={() => setOpen(false)}>Cloud Configuration Audits</Link>
                      <Link href="/#vapt" onClick={() => setOpen(false)}>Adversary Simulation</Link>
                    </nav>
                  </div>

                  {/* Column 3: Legal & Governance */}
                  <div>
                    <p className="deloitte-col-title">Governance &amp; Legal</p>
                    <nav className="deloitte-sub-links" aria-label="Legal and governance">
                      <Link href="/privacy" onClick={() => setOpen(false)}>Privacy Policy</Link>
                      <Link href="/terms" onClick={() => setOpen(false)}>Terms of Service</Link>
                      <Link href="/terms#disclosure" onClick={() => setOpen(false)}>Responsible Disclosure</Link>
                      <Link href="/standards" onClick={() => setOpen(false)}>Standards &amp; Frameworks</Link>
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

                <div className="deloitte-footer-bottom" style={{ marginTop: "40px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
                      <Link className="brand" href="/" aria-label="Aegis Wing home" style={{ gap: "10px" }} onClick={() => setOpen(false)}>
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
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "8px" }}>
                    <span style={{ fontSize: "13px", color: "#e5e7eb", fontWeight: 400 }}>Follow us</span>
                    <div className="deloitte-socials">
                      <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="Aegis Wing on LinkedIn" title="LinkedIn">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                        </svg>
                      </a>
                      <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" aria-label="Aegis Wing on YouTube" title="YouTube">
                        <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M23.5 6.2a3.01 3.01 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.56A3.01 3.01 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3.01 3.01 0 0 0 2.12 2.14c1.88.56 9.38.56 9.38.56s7.5 0 9.38-.56a3.01 3.01 0 0 0 2.12-2.14A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                        </svg>
                      </a>
                      <a href="mailto:contact@aegiswing.com" aria-label="Email contact@aegiswing.com" title="Email contact@aegiswing.com">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <rect width="20" height="16" x="2" y="4" rx="2" />
                          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                        </svg>
                      </a>
                      <a href="tel:+918870605474" aria-label="Call +91 88706 05474" title="Call +91 88706 05474">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                        </svg>
                      </a>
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
              </motion.div>
            </motion.footer>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
