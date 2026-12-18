"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/#vapt", label: "Offensive Security" },
  { href: "/services/web-vapt", label: "Services" },
  { href: "/standards", label: "Standards" },
  { href: "/aegis-wing-security-solutions-corporate-deck.pdf", label: "Deck PDF", external: true },
  { href: "/#contact", label: "Contact" },
];

export default function SiteHeader({ visible = true }) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [copiedMail, setCopiedMail] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("contact@aegiswing.com");
      setCopiedMail(true);
      setTimeout(() => setCopiedMail(false), 2000);
    } catch {
      window.location.href = "mailto:contact@aegiswing.com";
    }
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    if (drawerOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  const isActive = (href) => {
    if (href === "/standards") return pathname === "/standards";
    if (href === "/services/web-vapt") return pathname?.startsWith("/services");
    return false;
  };

  return (
    <>
      <header
        className="site-header"
        style={{
          transform: visible ? "translateY(0)" : "translateY(-84px)",
        }}
      >
        <Link className="brand" href="/" aria-label="Aegis Wing home">
          <img className="brand-mark" src="/aegis-logo.png" alt="Aegis Wing" />
        </Link>

        <nav className="main-nav" aria-label="Main navigation">
          {NAV_ITEMS.map((item) =>
            item.external ? (
              <a
                key={item.href}
                href={item.href}
                download
                style={{ color: "#b8ff00", fontWeight: 600 }}
              >
                {item.label} ↓
              </a>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  color: isActive(item.href) ? "#b8ff00" : undefined,
                  fontWeight: isActive(item.href) ? 700 : 500,
                }}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className={`header-mail-link ${copiedMail ? "pulse-confirm" : ""}`}
            onClick={copyEmail}
            title="Click to copy contact@aegiswing.com"
            style={
              copiedMail
                ? { borderColor: "#b8ff00", color: "#b8ff00", background: "rgba(184, 255, 0, 0.14)" }
                : undefined
            }
          >
            <span>{copiedMail ? "✓" : "✉"}</span>
            <span>{copiedMail ? "Copied!" : "contact@aegiswing.com"}</span>
          </button>
          <Link className="header-cta" href="/request-assessment?service=web_vapt" prefetch>
            Request Scope →
          </Link>
        </div>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={drawerOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={drawerOpen}
          onClick={() => setDrawerOpen((prev) => !prev)}
        >
          {drawerOpen ? "✕" : "☰"}
        </button>
      </header>

      {drawerOpen && (
        <>
          <div
            className="mobile-drawer-backdrop"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside className="mobile-drawer" aria-label="Mobile navigation">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <img className="brand-mark" src="/aegis-logo.png" alt="Aegis Wing" />
              <button
                type="button"
                className="mobile-menu-toggle"
                style={{ display: "inline-flex" }}
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
              >
                ✕
              </button>
            </div>

            <nav className="mobile-drawer-links">
              <Link href="/" onClick={() => setDrawerOpen(false)}>Home</Link>
              <Link href="/#vapt" onClick={() => setDrawerOpen(false)}>Offensive Security</Link>
              <Link href="/services/web-vapt" onClick={() => setDrawerOpen(false)}>Web Application VAPT</Link>
              <Link href="/services/api-security" onClick={() => setDrawerOpen(false)}>API Security Testing</Link>
              <Link href="/services/mobile-vapt" onClick={() => setDrawerOpen(false)}>Mobile App VAPT</Link>
              <Link href="/services/cloud-security" onClick={() => setDrawerOpen(false)}>Cloud &amp; Infra Audits</Link>
              <Link href="/standards" onClick={() => setDrawerOpen(false)}>Standards &amp; Methodologies</Link>
              <Link href="/privacy" onClick={() => setDrawerOpen(false)}>Privacy Policy</Link>
              <a
                href="/aegis-wing-security-solutions-corporate-deck.pdf"
                download
                style={{ color: "#b8ff00" }}
                onClick={() => setDrawerOpen(false)}
              >
                Download Corporate Deck (PDF) ↓
              </a>
            </nav>

            <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "10px" }}>
              <Link
                href="/request-assessment?service=web_vapt"
                className="btn-3d-lime"
                style={{ width: "100%" }}
                onClick={() => setDrawerOpen(false)}
              >
                Request Scope →
              </Link>
              <a
                href="mailto:contact@aegiswing.com"
                className="btn-3d-glass"
                style={{ width: "100%", fontSize: "13px" }}
              >
                contact@aegiswing.com
              </a>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
