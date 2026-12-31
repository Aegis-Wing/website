"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconMenu, IconClose } from "./Icons";
import { ScrollProgressBar } from "./Reveal";

const NAV_ITEMS = [
  { href: "/services/web-vapt", label: "Services" },
  { href: "/standards", label: "Standards" },
  { href: "/about", label: "About" },
  { href: "/careers", label: "Careers" },
  { href: "/aegis-wing-security-solutions-corporate-deck.pdf", label: "Deck", external: true },
];

export default function SiteHeader({ visible = true }) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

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
    if (href === "/about") return pathname === "/about";
    if (href === "/careers") return pathname === "/careers";
    if (href === "/services/web-vapt") return pathname?.startsWith("/services");
    return false;
  };

  return (
    <>
      <ScrollProgressBar />
      <header
        className="site-header"
        style={{
          transform: visible ? "translateY(0)" : "translateY(-84px)",
        }}
      >
        <Link className="brand" href="/" aria-label="Aegis Wing home" style={{ gap: "10px" }}>
          <img className="brand-mark" src="/aegis-logo.png" alt="Aegis Wing" />
          <span
            style={{
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.18em",
              color: "#94a3b8",
              paddingLeft: "10px",
              borderLeft: "1px solid rgba(148, 163, 184, 0.28)",
            }}
          >
            WING
          </span>
        </Link>

        <nav className="main-nav" aria-label="Main navigation">
          {NAV_ITEMS.map((item) =>
            item.external ? (
              <a
                key={item.href}
                href={item.href}
                download
                style={{ color: "#cbd5e1", fontWeight: 500 }}
              >
                {item.label} ↓
              </a>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  color: isActive(item.href) ? "#ffffff" : undefined,
                  fontWeight: isActive(item.href) ? 600 : 500,
                }}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="header-actions">
          <Link
            className="header-mail-link"
            href="/#contact"
            onClick={(e) => {
              const el = document.getElementById("contact");
              if (el) {
                e.preventDefault();
                el.scrollIntoView({ behavior: "smooth", block: "start" });
              }
            }}
          >
            Contact
          </Link>
          <Link className="header-cta" href="/request-assessment?service=web_vapt" prefetch>
            <span>Book an Assessment</span>
            <span className="arrow-nudge-icon">→</span>
          </Link>
        </div>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={drawerOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={drawerOpen}
          onClick={() => setDrawerOpen((prev) => !prev)}
        >
          {drawerOpen ? <IconClose size={18} /> : <IconMenu size={18} />}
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
                <IconClose size={18} />
              </button>
            </div>

            <nav className="mobile-drawer-links">
              <Link href="/" onClick={() => setDrawerOpen(false)}>Home</Link>
              <Link href="/about" onClick={() => setDrawerOpen(false)}>Learn about Aegis</Link>
              <Link href="/services/web-vapt" onClick={() => setDrawerOpen(false)}>Web Application VAPT</Link>
              <Link href="/services/api-security" onClick={() => setDrawerOpen(false)}>API Security Testing</Link>
              <Link href="/services/mobile-vapt" onClick={() => setDrawerOpen(false)}>Mobile App VAPT</Link>
              <Link href="/services/cloud-security" onClick={() => setDrawerOpen(false)}>Cloud &amp; Infra Audits</Link>
              <Link href="/standards" onClick={() => setDrawerOpen(false)}>Standards &amp; Methodologies</Link>
              <Link href="/careers" onClick={() => setDrawerOpen(false)}>Explore Careers</Link>
              <a
                href="/aegis-wing-security-solutions-corporate-deck.pdf"
                download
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
                Book an Assessment →
              </Link>
              <Link
                href="/#contact"
                className="btn-3d-glass"
                style={{ width: "100%", fontSize: "13px" }}
                onClick={() => setDrawerOpen(false)}
              >
                Contact
              </Link>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
