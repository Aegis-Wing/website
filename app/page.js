"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { CORE_FRAMEWORKS } from "./lib/standards-data";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import TurnstileWidget from "./components/TurnstileWidget";
import TerminalFinding from "./components/TerminalFinding";
import { HeadlineReveal, Reveal, MagneticWrap } from "./components/Reveal";
import { IconShield, IconTarget, IconUsers, IconGlobe, IconCode, IconSmartphone, IconCloud } from "./components/Icons";

const MARQUEE_FRAMEWORKS = [
  "OWASP WSTG v4.2",
  "OWASP ASVS",
  "OWASP TOP 10",
  "OWASP API SECURITY",
  "OWASP MASVS",
  "NIST SP 800-115",
  "NIST SSDF SP 800-218",
  "CIS BENCHMARKS",
  "CSA CLOUD CONTROLS MATRIX",
  "CWE",
  "CVSS",
];

const PRACTICE_DOMAINS = [
  {
    id: "web_vapt",
    num: "01",
    title: "Web Application Penetration Testing",
    shortTitle: "Web Applications",
    eyebrow: "OFFENSIVE SECURITY · WEB PLATFORMS",
    serviceCode: "web_vapt",
    route: "/services/web-vapt",
    standards: "OWASP WSTG v4.2 · OWASP ASVS L2 · OWASP Top 10",
    vectors: "Broken authentication, multi-tenant authorization bypass, SSRF, injection, race conditions, and business logic abuse",
    accessModel: "Authenticated grey-box or external black-box",
    duration: "5-10 Business Days",
    deliverables: "Executive risk brief, technical report with reproducible PoCs, remediation guidance, and closure retest where scoped",
    summary:
      "Manual adversarial assessment of mission-critical web applications, customer portals, and SaaS platforms. We emulate how determined attackers chain authentication, session, and business-logic flaws rather than stopping at automated scanner output.",
  },
  {
    id: "api_vapt",
    num: "02",
    title: "API & Microservices Security",
    shortTitle: "APIs & Microservices",
    eyebrow: "OFFENSIVE SECURITY · API INFRASTRUCTURE",
    serviceCode: "api_vapt",
    route: "/services/api-security",
    standards: "OWASP API Security Top 10 · OWASP WSTG · OWASP ASVS",
    vectors: "BOLA/IDOR, token forgery, OAuth/JWT misconfiguration, mass assignment, GraphQL abuse, and tenant data exposure",
    accessModel: "REST, GraphQL, or gRPC schema with test roles",
    duration: "4-8 Business Days",
    deliverables: "Endpoint coverage matrix, HTTP PoC evidence, CVSS/CWE risk ratings, and code-level authorization fixes",
    summary:
      "Deep-tier security testing across external and internal APIs. We isolate object-level authorization defects, broken trust boundaries between microservices, and exposed data flows before they reach production traffic.",
  },
  {
    id: "mobile_vapt",
    num: "03",
    title: "Mobile Application Security (iOS & Android)",
    shortTitle: "Mobile Applications",
    eyebrow: "OFFENSIVE SECURITY · MOBILE PLATFORMS",
    serviceCode: "mobile_vapt",
    route: "/services/mobile-vapt",
    standards: "OWASP MASVS · OWASP MASTG · OWASP MASWE",
    vectors: "Insecure local storage, cryptographic flaws, traffic interception, reverse engineering exposure, and deep-link/IPC abuse",
    accessModel: "IPA & APK/AAB binary analysis plus runtime testing",
    duration: "5-10 Business Days",
    deliverables: "MASVS-mapped findings register, reproduction evidence, platform-specific patches, and retest verification",
    summary:
      "Static reverse engineering combined with dynamic runtime instrumentation for native and cross-platform mobile apps. We validate client-side defenses alongside the backend APIs supporting your mobile estate.",
  },
  {
    id: "cloud_infra",
    num: "04",
    title: "Cloud Configuration & Infrastructure Audits",
    shortTitle: "Cloud & Infrastructure",
    eyebrow: "OFFENSIVE SECURITY · CLOUD ENVIRONMENTS",
    serviceCode: "cloud_infra",
    route: "/services/cloud-security",
    standards: "CIS Benchmarks · CSA Cloud Controls Matrix · NIST SP 800-115",
    vectors: "IAM privilege escalation paths, exposed storage and secrets, network misconfiguration, and metadata SSRF",
    accessModel: "Read-only audited IAM role across AWS, Azure, or GCP",
    duration: "3-7 Business Days",
    deliverables: "Misconfiguration register mapped to applicable CIS profiles, blast-radius ranking, and hardening templates",
    summary:
      "Structured configuration and architecture reviews across public cloud environments. We pinpoint over-privileged identities, drift from hardening baselines, and unintended internet exposure across compute, storage, and network layers.",
  },
  {
    id: "red_team",
    num: "05",
    title: "Adversary Simulation & Red Teaming",
    shortTitle: "Adversary Simulation",
    eyebrow: "OFFENSIVE SECURITY · FULL-SCOPE SIMULATION",
    serviceCode: "red_team",
    route: "/request-assessment?service=red_team",
    standards: "NIST SP 800-115 · Threat-informed attack scenarios",
    vectors: "External perimeter compromise, lateral movement, privilege escalation, and detection-response resilience testing",
    accessModel: "Objective-driven engagement under signed Rules of Engagement",
    duration: "2-4 Weeks",
    deliverables: "Kill-chain narrative, detection-gap analysis, prioritized defensive controls, and executive debrief",
    summary:
      "Goal-oriented offensive engagements designed to measure how well your people, processes, and telemetry withstand a realistic attacker pursuing critical business assets.",
  },
];

const METHODOLOGY_STEPS = [
  {
    num: "01",
    title: "Scope & Authorization",
    desc: "Define in-scope assets, testing windows, emergency contacts, and signed Rules of Engagement prior to any active assessment.",
  },
  {
    num: "02",
    title: "Manual Adversarial Testing",
    desc: "Execute structured testing informed by OWASP, NIST, and CIS references, prioritizing real-world exploit chains over automated noise.",
  },
  {
    num: "03",
    title: "Evidence & Risk Classification",
    desc: "Deliver reproducible proof-of-concept evidence scored with CWE/CVSS alongside plain-language business impact and patch guidance.",
  },
  {
    num: "04",
    title: "Remediation Verification",
    desc: "Verify patched vulnerabilities and document residual risk closure where retesting is included in the engagement scope.",
  },
];

export default function Home() {
  const [navVisible, setNavVisible] = useState(true);
  const [selectedPractice, setSelectedPractice] = useState(PRACTICE_DOMAINS[0]);
  const [standardsFilter, setStandardsFilter] = useState("ALL");

  // Cached CISA KEV Watch
  const [entries, setEntries] = useState([]);
  const [reportState, setReportState] = useState("Loading advisories…");
  const [refreshing, setRefreshing] = useState(false);
  const [query, setQuery] = useState("");
  const [reportRequest, setReportRequest] = useState(0);

  // Lean Executive Inquiry Form (Option A)
  const [quickForm, setQuickForm] = useState({
    name: "",
    email: "",
    company: "",
    service: "web_vapt",
    message: "",
    consent: false,
    bot_field: "",
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [formStatus, setFormStatus] = useState({ type: "", text: "" });
  const [submittedRef, setSubmittedRef] = useState(null);
  const [submittedDetails, setSubmittedDetails] = useState(null);
  const [turnstileToken, setTurnstileToken] = useState("");

  const previousY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setNavVisible(currentY < 60 || currentY < previousY.current);
      previousY.current = currentY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    let alive = true;
    const loadReports = async () => {
      setRefreshing(true);
      setReportState("Loading CISA KEV advisories…");
      try {
        const res = await fetch("/api/v1/cisa-kev", { cache: "no-store" });
        if (!res.ok) throw new Error("Feed unavailable");
        const catalog = await res.json();
        const latest = Array.isArray(catalog.vulnerabilities)
          ? catalog.vulnerabilities.slice(0, 8)
          : [];
        if (alive && latest.length > 0) {
          setEntries(latest);
          const sourceLabel =
            catalog.source === "live_cached"
              ? "CISA KEV cached feed"
              : "CISA KEV verified snapshot";
          const updated = catalog.lastUpdated
            ? new Date(catalog.lastUpdated).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })
            : "current";
          setReportState(`${sourceLabel} · Updated ${updated}`);
        }
      } catch {
        if (alive) {
          setReportState("Advisory refresh queued. Please try again shortly.");
        }
      } finally {
        if (alive) setRefreshing(false);
      }
    };
    loadReports();
    return () => {
      alive = false;
    };
  }, [reportRequest]);

  const handleInputChange = (field, value) => {
    setQuickForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (formStatus.type === "error") {
      setFormStatus({ type: "", text: "" });
    }
  };

  const submitEnquiry = async (e) => {
    e.preventDefault();
    setFormStatus({ type: "", text: "" });
    setFieldErrors({});

    const trimmedName = quickForm.name.trim();
    const trimmedEmail = quickForm.email.trim();
    const trimmedCompany = quickForm.company.trim();
    const errors = {};

    if (!trimmedName) errors.name = "Full name is required.";
    if (!trimmedEmail) {
      errors.email = "Business email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = "Enter a valid business email address.";
    }
    if (!trimmedCompany) errors.company = "Company or organization is required.";
    if (!quickForm.consent) errors.consent = "Please acknowledge the Privacy Policy to proceed.";

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFormStatus({ type: "error", text: "Please complete the highlighted fields." });
      return;
    }

    setSending(true);
    const payload = {
      contact: {
        full_name: trimmedName,
        business_email: trimmedEmail.toLowerCase(),
        company_name: trimmedCompany,
        job_title: "Technical / Scoping Lead",
        country: "IN",
      },
      assessment: {
        service: quickForm.service,
        environment: "production",
        access_model: "grey_box",
        timeline: "within_2_4_weeks",
        objectives: quickForm.message.trim(),
        tech_stack: [],
      },
      privacy_acknowledgement: { accepted: quickForm.consent },
      bot_field: quickForm.bot_field,
      turnstile_token: turnstileToken || undefined,
    };

    try {
      const res = await fetch("/api/v1/assessment-inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Unable to submit inquiry.");
      }
      setSubmittedRef(data.reference);
      setSubmittedDetails({
        name: trimmedName,
        email: trimmedEmail,
        company: trimmedCompany,
      });
    } catch (err) {
      setFormStatus({
        type: "error",
        text: err.message || "Submission failed. Please email contact@aegiswing.com directly.",
      });
    } finally {
      setSending(false);
    }
  };

  const displayedFrameworks = CORE_FRAMEWORKS.filter((fw) => {
    if (standardsFilter === "OFFENSIVE") return fw.category.includes("Offensive");
    if (standardsFilter === "DEVELOPMENT") return fw.category.includes("Development");
    if (standardsFilter === "CLOUD") return fw.category.includes("Infrastructure") || fw.category.includes("Governance");
    return true;
  }).slice(0, 8);

  const filteredEntries = entries.filter((entry) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      (entry.cveID || "").toLowerCase().includes(q) ||
      (entry.vendorProject || "").toLowerCase().includes(q) ||
      (entry.product || "").toLowerCase().includes(q) ||
      (entry.vulnerabilityName || "").toLowerCase().includes(q)
    );
  });

  return (
    <main className="page-shell">
      <SiteHeader visible={navVisible} />

      {/* =====================================================================
          1. EXECUTIVE HERO
          ===================================================================== */}
      <section
        className="hero"
        id="top"
        style={{ paddingTop: "148px", paddingBottom: "72px", position: "relative", overflow: "hidden" }}
      >
        <div className="hero-aurora" aria-hidden="true" />
        <div className="cyber-lines-overlay" aria-hidden="true">
          <div className="cyber-grid-mesh" />
        </div>

        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "inline-block",
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#9aa3b2",
            marginBottom: "24px",
          }}
        >
          Aegis Wing · Offensive Security &amp; Secure Engineering
        </div>

        <HeadlineReveal
          text="Find what breaks before adversaries do."
          style={{
            position: "relative",
            zIndex: 1,
            fontSize: "clamp(36px, 4.6vw, 56px)",
            fontWeight: 600,
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
            color: "#f5f7fa",
            maxWidth: "22ch",
            margin: "0 auto 22px",
            textWrap: "balance",
          }}
        />

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: "relative",
            zIndex: 1,
            fontSize: "clamp(15px, 1.4vw, 18px)",
            lineHeight: 1.65,
            color: "#9aa3b2",
            maxWidth: "58ch",
            margin: "0 auto 34px",
            textWrap: "balance",
          }}
        >
          Independent, manual penetration testing across web applications, APIs, mobile platforms, and cloud infrastructure - backed by senior software engineering that helps you remediate decisively.
        </motion.p>

        <motion.div
          className="hero-cta-group"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
          style={{ position: "relative", zIndex: 1 }}
        >
          <MagneticWrap>
            <Link href="/request-assessment?service=web_vapt" className="btn-3d-lime">
              <span>Book an Assessment</span>
              <span className="arrow-nudge-icon">→</span>
            </Link>
          </MagneticWrap>
          <a
            href="/aegis-wing-security-solutions-corporate-deck.pdf"
            download
            className="btn-3d-glass"
          >
            Download Corporate Deck ↓
          </a>
        </motion.div>
      </section>

      {/* =====================================================================
          INFINITE FRAMEWORK MARQUEE
          ===================================================================== */}
      <div className="framework-marquee-wrap" aria-label="Recognized security standards">
        <div className="framework-marquee-track">
          {[...MARQUEE_FRAMEWORKS, ...MARQUEE_FRAMEWORKS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="framework-marquee-item">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* =====================================================================
          2. REVAMPED PRACTICE & METHODOLOGY EXPLORER (LEFT RAIL + DOSSIER)
          ===================================================================== */}
      <section className="practice-explorer" id="vapt" aria-labelledby="practice-heading">
        <div className="practice-explorer-header">
          <div>
            <span className="practice-explorer-eyebrow">Offensive Security Practice</span>
            <h2 className="practice-explorer-title" id="practice-heading">
              Assessment scope by target estate
            </h2>
          </div>
          <p style={{ margin: 0, fontSize: "14px", color: "#8f99aa", maxWidth: "400px", lineHeight: 1.55 }}>
            Select a testing discipline to review applicable standards, threat scenarios, authorization model, and expected deliverables.
          </p>
        </div>

        <div className="practice-explorer-grid">
          <div className="practice-rail" role="tablist" aria-label="Security testing disciplines">
            {PRACTICE_DOMAINS.map((domain) => {
              const isActive = selectedPractice.id === domain.id;
              return (
                <button
                  key={domain.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`practice-rail-item ${isActive ? "active" : ""}`}
                  onClick={() => setSelectedPractice(domain)}
                >
                  <span className="practice-rail-num">{domain.num}</span>
                  <span className="practice-rail-name">{domain.title}</span>
                </button>
              );
            })}
          </div>

          <div className="practice-dossier" role="tabpanel">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedPractice.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              >
                <span
                  style={{
                    display: "block",
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    color: "#60a5fa",
                    marginBottom: "10px",
                  }}
                >
                  {selectedPractice.eyebrow}
                </span>
                <h3
                  style={{
                    fontSize: "clamp(24px, 2.5vw, 32px)",
                    fontWeight: 600,
                    letterSpacing: "-0.025em",
                    color: "#f5f7fa",
                    margin: "0 0 14px",
                  }}
                >
                  {selectedPractice.title}
                </h3>
                <p style={{ fontSize: "15px", lineHeight: 1.7, color: "#a8b2c2", margin: 0, maxWidth: "66ch" }}>
                  {selectedPractice.summary}
                </p>

                <div className="practice-dossier-meta-row">
                  <div>
                    <span className="practice-meta-label">Reference Frameworks</span>
                    <span className="practice-meta-value">{selectedPractice.standards}</span>
                  </div>
                  <div>
                    <span className="practice-meta-label">Primary Threat Scenarios</span>
                    <span className="practice-meta-value">{selectedPractice.vectors}</span>
                  </div>
                  <div>
                    <span className="practice-meta-label">Authorization &amp; Access</span>
                    <span className="practice-meta-value">{selectedPractice.accessModel}</span>
                    <span className="practice-meta-sub">Signed Rules of Engagement required before execution</span>
                  </div>
                  <div>
                    <span className="practice-meta-label">Typical Duration &amp; Output</span>
                    <span className="practice-meta-value">{selectedPractice.duration}</span>
                    <span className="practice-meta-sub">{selectedPractice.deliverables}</span>
                  </div>
                </div>

                <TerminalFinding domainId={selectedPractice.id} />

                <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "center" }}>
                  <Link
                    href={`/request-assessment?service=${selectedPractice.serviceCode}`}
                    className="btn-3d-cobalt"
                  >
                    <span>Scope {selectedPractice.shortTitle}</span>
                    <span className="arrow-nudge-icon">→</span>
                  </Link>
                  <Link href={selectedPractice.route} className="btn-3d-glass">
                    View Service Details
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. EXECUTIVE PRINCIPLES (3 CRISP ARCHITECTURAL COLUMNS)
          ===================================================================== */}
      <section style={{ maxWidth: "1180px", margin: "0 auto 88px", padding: "0 24px" }}>
        <Reveal>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "24px",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "36px",
          }}
        >
          <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
            <div style={{ color: "#60a5fa", marginTop: "2px", flexShrink: 0 }}><IconTarget size={20} /></div>
            <div>
              <h3 style={{ fontSize: "16px", fontWeight: 600, color: "#f5f7fa", margin: "0 0 6px" }}>
                Evidence Over Volume
              </h3>
              <p style={{ fontSize: "14px", color: "#9aa3b2", lineHeight: 1.6, margin: 0 }}>
                Every reported weakness is manually validated with reproducible proof-of-concept evidence and clear business risk. No unverified scanner dumps.
              </p>
            </div>
          </div>
          <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
            <div style={{ color: "#60a5fa", marginTop: "2px", flexShrink: 0 }}><IconShield size={20} /></div>
            <div>
              <h3 style={{ fontSize: "16px", fontWeight: 600, color: "#f5f7fa", margin: "0 0 6px" }}>
                Strict Authorization Governance
              </h3>
              <p style={{ fontSize: "14px", color: "#9aa3b2", lineHeight: 1.6, margin: 0 }}>
                Zero active testing begins without documented scope, emergency escalation paths, mutual NDA where required, and signed Rules of Engagement.
              </p>
            </div>
          </div>
          <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
            <div style={{ color: "#60a5fa", marginTop: "2px", flexShrink: 0 }}><IconUsers size={20} /></div>
            <div>
              <h3 style={{ fontSize: "16px", fontWeight: 600, color: "#f5f7fa", margin: "0 0 6px" }}>
                Direct Engineer-to-Engineer Delivery
              </h3>
              <p style={{ fontSize: "14px", color: "#9aa3b2", lineHeight: 1.6, margin: 0 }}>
                Collaborate directly with the security assessors and engineers performing the work - from initial scoping through remediation review.
              </p>
            </div>
          </div>
        </div>
        </Reveal>
      </section>

      {/* =====================================================================
          4. ENGAGEMENT LIFECYCLE
          ===================================================================== */}
      <section style={{ maxWidth: "1180px", margin: "0 auto 88px", padding: "0 24px" }}>
        <Reveal>
        <div style={{ borderBottom: "1px solid rgba(255,255,255,0.12)", paddingBottom: "20px", marginBottom: "32px" }}>
          <span className="practice-explorer-eyebrow">Engagement Lifecycle</span>
          <h2 className="practice-explorer-title">How every assessment is executed</h2>
        </div>

        <div className="deck-process-grid" style={{ marginTop: 0 }}>
          {METHODOLOGY_STEPS.map((step) => (
            <div
              key={step.num}
              style={{
                borderTop: "2px solid rgba(59, 130, 246, 0.45)",
                paddingTop: "20px",
              }}
            >
              <div style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", color: "#60a5fa", marginBottom: "10px" }}>
                PHASE {step.num}
              </div>
              <h3 style={{ fontSize: "18px", fontWeight: 600, color: "#f5f7fa", margin: "0 0 10px" }}>
                {step.title}
              </h3>
              <p style={{ fontSize: "14px", color: "#9aa3b2", lineHeight: 1.6, margin: 0 }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
        </Reveal>
      </section>

      {/* =====================================================================
          5. STANDARDS & FRAMEWORKS MATRIX
          ===================================================================== */}
      <section className="standards-section" id="standards-matrix" style={{ paddingTop: "20px" }}>
        <div className="standards-section-header">
          <span className="practice-explorer-eyebrow">Methodology References</span>
          <h2 className="practice-explorer-title" style={{ marginBottom: "12px" }}>
            Standards &amp; Frameworks
          </h2>
          <p className="section-desc" style={{ color: "#9aa3b2" }}>
            Engagements are informed by recognized industry standards tailored to the architecture, scope, and risk profile of each client system.
          </p>
        </div>

        <div className="standards-filter-bar" role="tablist" aria-label="Filter frameworks">
          {[
            { id: "ALL", label: "All References" },
            { id: "OFFENSIVE", label: "Offensive Testing" },
            { id: "DEVELOPMENT", label: "Secure Development" },
            { id: "CLOUD", label: "Cloud & Governance" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`filter-pill ${standardsFilter === tab.id ? "active" : ""}`}
              onClick={() => setStandardsFilter(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="frameworks-grid" style={{ marginTop: "24px" }}>
          {displayedFrameworks.map((fw) => (
            <article key={fw.id} className="framework-card" style={{ padding: "24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
                <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em", color: "#60a5fa", textTransform: "uppercase" }}>
                  {fw.abbreviation}
                </span>
                <span style={{ fontSize: "11px", color: "#6e7889" }}>{fw.versionNote}</span>
              </div>
              <h3 style={{ fontSize: "17px", fontWeight: 600, color: "#f5f7fa", margin: "0 0 8px" }}>
                {fw.fullName}
              </h3>
              <p style={{ fontSize: "13px", color: "#9aa3b2", lineHeight: 1.6, margin: "0 0 16px" }}>
                {fw.purpose}
              </p>
              <a
                href={fw.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: "13px", fontWeight: 500, color: "#e2e8f0", textDecoration: "underline", textUnderlineOffset: "4px" }}
              >
                Official specification ↗
              </a>
            </article>
          ))}
        </div>

        <div style={{ marginTop: "28px", textAlign: "center" }}>
          <Link href="/standards" className="btn-3d-glass">
            View Complete Standards Directory →
          </Link>
        </div>
      </section>

      {/* =====================================================================
          6. SECURE DIGITAL ENGINEERING CAPABILITIES
          ===================================================================== */}
      <section style={{ maxWidth: "1180px", margin: "0 auto 88px", padding: "0 24px" }} id="capabilities">
        <Reveal>
        <div style={{ borderBottom: "1px solid rgba(255,255,255,0.12)", paddingBottom: "20px", marginBottom: "28px" }}>
          <span className="practice-explorer-eyebrow">Advisory &amp; Engineering</span>
          <h2 className="practice-explorer-title">Built secure from the first commit</h2>
        </div>

        <div className="bento-grid" style={{ marginTop: 0 }}>
          <div className="bento-card" style={{ padding: "28px" }}>
            <div style={{ color: "#60a5fa", marginBottom: "14px" }}><IconGlobe size={20} /></div>
            <h3 style={{ fontSize: "18px", fontWeight: 600, margin: "0 0 8px" }}>Web Application Engineering</h3>
            <p style={{ fontSize: "14px", color: "#9aa3b2", lineHeight: 1.6, margin: 0 }}>
              Resilient SaaS platforms and enterprise web applications engineered with least-privilege architecture and OWASP ASVS controls.
            </p>
          </div>
          <div className="bento-card" style={{ padding: "28px" }}>
            <div style={{ color: "#60a5fa", marginBottom: "14px" }}><IconCode size={20} /></div>
            <h3 style={{ fontSize: "18px", fontWeight: 600, margin: "0 0 8px" }}>Corporate Web Platforms</h3>
            <p style={{ fontSize: "14px", color: "#9aa3b2", lineHeight: 1.6, margin: 0 }}>
              Fast, accessible, hardened websites built for enterprise credibility, search visibility, and strict HTTP security posture.
            </p>
          </div>
          <div className="bento-card" style={{ padding: "28px" }}>
            <div style={{ color: "#60a5fa", marginBottom: "14px" }}><IconSmartphone size={20} /></div>
            <h3 style={{ fontSize: "18px", fontWeight: 600, margin: "0 0 8px" }}>Mobile Application Development</h3>
            <p style={{ fontSize: "14px", color: "#9aa3b2", lineHeight: 1.6, margin: 0 }}>
              iOS and Android applications integrating secure storage, strong authentication flows, and hardened API communication.
            </p>
          </div>
          <div className="bento-card" style={{ padding: "28px" }}>
            <div style={{ color: "#60a5fa", marginBottom: "14px" }}><IconCloud size={20} /></div>
            <h3 style={{ fontSize: "18px", fontWeight: 600, margin: "0 0 8px" }}>Secure Source Code Review</h3>
            <p style={{ fontSize: "14px", color: "#9aa3b2", lineHeight: 1.6, margin: 0 }}>
              Manual line-by-line review of critical repositories to eliminate injection, broken access control, and secrets exposure before release.
            </p>
          </div>
        </div>
        </Reveal>
      </section>

      {/* =====================================================================
          7. SECOND TO LAST: KNOWN EXPLOITED VULNERABILITIES WATCH (CISA KEV)
          ===================================================================== */}
      <section style={{ maxWidth: "1180px", margin: "0 auto 88px", padding: "0 24px" }} id="reports">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: "20px",
            flexWrap: "wrap",
            borderBottom: "1px solid rgba(255,255,255,0.12)",
            paddingBottom: "20px",
            marginBottom: "24px",
          }}
        >
          <div>
            <span className="practice-explorer-eyebrow">Security Desk · CISA KEV Intel</span>
            <h2 className="practice-explorer-title">Known Exploited Vulnerabilities Watch</h2>
            <p style={{ margin: "8px 0 0", fontSize: "13px", color: "#8f99aa" }}>{reportState}</p>
          </div>

          <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
            <input
              type="search"
              placeholder="Filter CVE, vendor, or product…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="dark-input"
              style={{ width: "260px", padding: "10px 14px", fontSize: "13px" }}
              aria-label="Filter CISA KEV entries"
            />
            <button
              type="button"
              className="btn-3d-glass"
              onClick={() => setReportRequest((n) => n + 1)}
              disabled={refreshing}
              style={{ padding: "10px 16px", fontSize: "13px" }}
            >
              {refreshing ? "Refreshing…" : "Refresh"}
            </button>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "16px",
          }}
        >
          {filteredEntries.map((entry) => (
            <article
              key={entry.cveID}
              style={{
                background: "#0a0c10",
                border: "1px solid rgba(255,255,255,0.1)",
                padding: "20px 22px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
                <a
                  href={`https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=${encodeURIComponent(entry.cveID)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: "13px", fontWeight: 700, color: "#60a5fa", letterSpacing: "0.02em" }}
                >
                  {entry.cveID}
                </a>
                <span style={{ fontSize: "11px", color: "#6e7889" }}>Added {entry.dateAdded}</span>
              </div>
              <div style={{ fontSize: "15px", fontWeight: 600, color: "#f5f7fa", lineHeight: 1.35 }}>
                {entry.vulnerabilityName}
              </div>
              <div style={{ fontSize: "13px", color: "#9aa3b2", lineHeight: 1.55 }}>
                {entry.shortDescription}
              </div>
              <div style={{ fontSize: "12px", color: "#6e7889", marginTop: "auto", paddingTop: "6px" }}>
                {entry.vendorProject} · {entry.product}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* =====================================================================
          8. FINAL SECTION BEFORE FOOTER: EXECUTIVE INQUIRY FORM (OPTION A)
          ===================================================================== */}
      <section style={{ maxWidth: "1180px", margin: "0 auto 96px", padding: "0 24px" }} id="contact">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(280px, 0.9fr) minmax(320px, 1.1fr)",
            gap: "48px",
            alignItems: "start",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "56px",
          }}
        >
          <div>
            <span className="practice-explorer-eyebrow">Initiate an Engagement</span>
            <h2
              style={{
                fontSize: "clamp(28px, 3.4vw, 42px)",
                fontWeight: 500,
                letterSpacing: "-0.025em",
                color: "#f5f7fa",
                margin: "0 0 16px",
                lineHeight: 1.15,
              }}
            >
              Discuss your security scope with our team.
            </h2>
            <p style={{ fontSize: "15px", color: "#9aa3b2", lineHeight: 1.7, margin: "0 0 28px" }}>
              Share your objectives and target platform. Inquiries are routed directly to our Chennai security desk for prompt, confidential scoping and mutual NDA preparation if needed.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "14px", color: "#cbd5e1" }}>
              <div>
                <span style={{ color: "#6e7889", marginRight: "10px" }}>Email</span>
                <a href="mailto:contact@aegiswing.com" style={{ color: "#f5f7fa", textDecoration: "underline", textUnderlineOffset: "4px" }}>
                  contact@aegiswing.com
                </a>
              </div>
              <div>
                <span style={{ color: "#6e7889", marginRight: "10px" }}>Phone</span>
                <a href="tel:+918870605474" style={{ color: "#f5f7fa" }}>
                  +91 88706 05474
                </a>
                <span style={{ color: "#6e7889", margin: "0 8px" }}>·</span>
                <a href="tel:+919220756569" style={{ color: "#f5f7fa" }}>
                  +91 92207 56569
                </a>
              </div>
              <div>
                <span style={{ color: "#6e7889", marginRight: "10px" }}>Full Portal</span>
                <Link href="/request-assessment" style={{ color: "#60a5fa" }}>
                  Detailed assessment scoping form →
                </Link>
              </div>
            </div>
          </div>

          <div
            style={{
              background: "#0a0c10",
              border: "1px solid rgba(255,255,255,0.12)",
              padding: "36px",
            }}
          >
            {submittedRef ? (
              <div style={{ padding: "12px 0" }}>
                <div style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.14em", color: "#60a5fa", marginBottom: "10px" }}>
                  INQUIRY RECEIVED
                </div>
                <h3 style={{ fontSize: "24px", fontWeight: 600, color: "#f5f7fa", margin: "0 0 12px" }}>
                  Thank you, {submittedDetails?.name}.
                </h3>
                <p style={{ fontSize: "14px", color: "#9aa3b2", lineHeight: 1.65, margin: "0 0 20px" }}>
                  Your inquiry for <strong style={{ color: "#f5f7fa" }}>{submittedDetails?.company}</strong> has been routed to our security desk. We will respond to <strong style={{ color: "#f5f7fa" }}>{submittedDetails?.email}</strong> shortly.
                </p>
                <div style={{ fontSize: "13px", fontWeight: 600, color: "#f5f7fa", padding: "10px 14px", border: "1px solid rgba(255,255,255,0.16)", display: "inline-block", marginBottom: "20px" }}>
                  Reference: {submittedRef}
                </div>
                <div>
                  <button
                    type="button"
                    className="btn-3d-glass"
                    onClick={() => {
                      setSubmittedRef(null);
                      setQuickForm({
                        name: "",
                        email: "",
                        company: "",
                        service: "web_vapt",
                        message: "",
                        consent: false,
                        bot_field: "",
                      });
                    }}
                  >
                    Submit another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={submitEnquiry} noValidate>
                <div className="honeypot-field" aria-hidden="true">
                  <label>
                    Leave empty
                    <input
                      name="bot_field"
                      tabIndex={-1}
                      autoComplete="off"
                      value={quickForm.bot_field}
                      onChange={(e) => handleInputChange("bot_field", e.target.value)}
                    />
                  </label>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "12px", color: "#9aa3b2", marginBottom: "6px" }}>Full Name *</label>
                    <input
                      className={`dark-input ${fieldErrors.name ? "input-error" : ""}`}
                      required
                      placeholder="Your name"
                      value={quickForm.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                    />
                    {fieldErrors.name && <span className="field-error-msg">{fieldErrors.name}</span>}
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "12px", color: "#9aa3b2", marginBottom: "6px" }}>Work Email *</label>
                    <input
                      type="email"
                      className={`dark-input ${fieldErrors.email ? "input-error" : ""}`}
                      required
                      placeholder="name@company.com"
                      value={quickForm.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                    />
                    {fieldErrors.email && <span className="field-error-msg">{fieldErrors.email}</span>}
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "12px", color: "#9aa3b2", marginBottom: "6px" }}>Company / Organization *</label>
                    <input
                      className={`dark-input ${fieldErrors.company ? "input-error" : ""}`}
                      required
                      placeholder="Organization name"
                      value={quickForm.company}
                      onChange={(e) => handleInputChange("company", e.target.value)}
                    />
                    {fieldErrors.company && <span className="field-error-msg">{fieldErrors.company}</span>}
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "12px", color: "#9aa3b2", marginBottom: "6px" }}>Service Needed</label>
                    <select
                      className="dark-select"
                      value={quickForm.service}
                      onChange={(e) => handleInputChange("service", e.target.value)}
                    >
                      <option value="web_vapt">Web Application VAPT</option>
                      <option value="api_vapt">API Security Testing</option>
                      <option value="mobile_vapt">Mobile Application VAPT</option>
                      <option value="cloud_infra">Cloud Configuration Audit</option>
                      <option value="red_team">Adversary Simulation / Red Team</option>
                      <option value="web_app_dev">Web Application Development</option>
                      <option value="website_dev">Website Development</option>
                      <option value="mobile_app_dev">Mobile Application Development</option>
                    </select>
                  </div>
                </div>

                <div style={{ marginBottom: "18px" }}>
                  <label style={{ display: "block", fontSize: "12px", color: "#9aa3b2", marginBottom: "6px" }}>Brief Message (Optional)</label>
                  <textarea
                    className="dark-textarea"
                    rows={3}
                    placeholder="Briefly describe your target platform or assessment goals…"
                    value={quickForm.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                  />
                </div>

                <div style={{ marginBottom: "22px" }}>
                  <label style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "12px", color: "#9aa3b2", lineHeight: 1.5, cursor: "pointer" }}>
                    <input
                      type="checkbox"
                      checked={quickForm.consent}
                      onChange={(e) => handleInputChange("consent", e.target.checked)}
                      style={{ marginTop: "2px", accentColor: "#2563eb" }}
                    />
                    <span>
                      I acknowledge the{" "}
                      <Link href="/privacy" style={{ color: "#f5f7fa", textDecoration: "underline" }}>
                        Privacy Policy
                      </Link>{" "}
                      and understand testing requires signed authorization.
                    </span>
                  </label>
                  {fieldErrors.consent && <span className="field-error-msg">{fieldErrors.consent}</span>}
                </div>

                <TurnstileWidget onVerify={setTurnstileToken} />

                <button
                  type="submit"
                  className="btn-3d-lime"
                  disabled={sending}
                  style={{ width: "100%", padding: "14px", fontSize: "14px" }}
                >
                  {sending ? "Submitting…" : "Send Inquiry →"}
                </button>

                {formStatus.text && (
                  <div
                    style={{
                      marginTop: "14px",
                      padding: "12px",
                      fontSize: "13px",
                      color: "#fca5a5",
                      border: "1px solid rgba(248, 113, 113, 0.3)",
                      background: "rgba(127, 29, 29, 0.2)",
                    }}
                  >
                    {formStatus.text}
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. FINAL: DELOITTE-INSPIRED "LET'S CONNECT" EXECUTIVE FOOTER
          ===================================================================== */}
      <SiteFooter />
    </main>
  );
}
