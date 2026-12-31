"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { CORE_FRAMEWORKS } from "./lib/standards-data";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import TurnstileWidget from "./components/TurnstileWidget";
import TerminalFinding from "./components/TerminalFinding";
import CyberActionSpiral from "./components/CyberActionSpiral";
import PracticeArcSelector from "./components/PracticeArcSelector";
import EngagementLifecycleSection from "./components/EngagementLifecycleSection";
import StandardsLedgerSection from "./components/StandardsLedgerSection";
import EngineeringShowcaseSection from "./components/EngineeringShowcaseSection";
import { HeadlineReveal, Reveal, MagneticWrap } from "./components/Reveal";
import { IconShield, IconTarget, IconUsers } from "./components/Icons";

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
    vectors: "Broken auth, BOLA/IDOR, SSRF, injection & business logic abuse",
    accessModel: "Authenticated grey-box or external black-box with UAT roles",
    duration: "5-10 Business Days",
    deliverables: "Exec brief, PoC report, fixes & retest",
    summary:
      "Hybrid VA/PT combining Kali Linux & Burp Suite for coverage with hands-on manual exploitation to chain auth, session, and business-logic flaws.",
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
    vectors: "BOLA/IDOR, token forgery, OAuth/JWT flaws, GraphQL & tenant leaks",
    accessModel: "Swagger/OpenAPI or Postman collection with scoped test roles",
    duration: "4-8 Business Days",
    deliverables: "Endpoint matrix, HTTP PoCs & auth fixes",
    summary:
      "Deep-tier security testing across external and backend APIs to isolate object-level auth defects, broken service trust boundaries, and data exposure.",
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
    vectors: "Insecure local storage, crypto flaws, MITM bypass & deep-link abuse",
    accessModel: "IPA & APK/AAB static binary analysis plus runtime testing",
    duration: "5-10 Business Days",
    deliverables: "MASVS register, PoCs, patches & retest",
    summary:
      "Static reverse engineering paired with dynamic runtime instrumentation for native and cross-platform mobile apps and their supporting APIs.",
  },
  {
    id: "cloud_infra",
    num: "04",
    title: "Cloud Configuration & Infrastructure Audits",
    shortTitle: "Cloud & Infrastructure",
    eyebrow: "OFFENSIVE SECURITY · CLOUD ENVIRONMENTS",
    serviceCode: "cloud_infra",
    route: "/services/cloud-security",
    standards: "CIS Benchmarks · CSA Cloud Controls · NIST SP 800-115",
    vectors: "IAM privilege escalation, exposed buckets/secrets & network drift",
    accessModel: "Read-only audited IAM role across AWS, Azure, GCP & network IPs",
    duration: "3-7 Business Days",
    deliverables: "CIS drift register, blast-radius & hardening",
    summary:
      "Structured configuration and perimeter reviews across cloud and network assets to eliminate over-privileged IAM roles and unintended exposure.",
  },
  {
    id: "red_team",
    num: "05",
    title: "Adversary Simulation & Red Teaming",
    shortTitle: "Adversary Simulation",
    eyebrow: "OFFENSIVE SECURITY · FULL-SCOPE SIMULATION",
    serviceCode: "red_team",
    route: "/services/adversary-simulation",
    standards: "NIST SP 800-115 · Threat-Informed Attack Scenarios",
    vectors: "Perimeter breach, lateral movement, escalation & detection gaps",
    accessModel: "Objective-driven engagement under signed Rules of Engagement",
    duration: "2-4 Weeks",
    deliverables: "Kill-chain narrative, telemetry & debrief",
    summary:
      "Goal-oriented offensive engagements measuring how your engineering team, infrastructure, and telemetry withstand a realistic adversary.",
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
    title: "Hybrid VA/PT Execution",
    desc: "Combine industry tools (Kali Linux, Burp Suite) for VA breadth with dedicated manual effort for PT to validate real exploit chains.",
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

  return (
    <main className="page-shell">
      <SiteHeader visible={navVisible} />

      {/* =====================================================================
          1. EXECUTIVE 2-COLUMN HERO + LIVE CYBER ACTION SPIRAL
          ===================================================================== */}
      <section className="hero-split-section" id="top">
        <div className="hero-aurora" aria-hidden="true" />
        <div className="cyber-lines-overlay" aria-hidden="true">
          <div className="cyber-grid-mesh" />
        </div>

        <div className="hero-split-grid">
          <div className="hero-split-left">
            <div
              style={{
                display: "inline-block",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#9aa3b2",
                marginBottom: "18px",
              }}
            >
              Aegis Wing · Offensive Security &amp; Secure Engineering
            </div>

            <HeadlineReveal
              text="Break it first. Build it right."
              style={{
                fontSize: "clamp(38px, 4.6vw, 58px)",
                fontWeight: 600,
                letterSpacing: "-0.03em",
                lineHeight: 1.08,
                color: "#f5f7fa",
                maxWidth: "15ch",
                margin: "0 0 14px",
              }}
            />

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontSize: "clamp(16px, 1.45vw, 20px)",
                fontWeight: 500,
                color: "#cbd5e1",
                margin: "0 0 14px",
                letterSpacing: "-0.01em",
              }}
            >
              We test like adversaries. We build like engineers.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontSize: "clamp(14.5px, 1.25vw, 16px)",
                lineHeight: 1.65,
                color: "#9aa3b2",
                maxWidth: "52ch",
                margin: "0 0 28px",
              }}
            >
              A hybrid VA/PT approach combining industry tooling and manual effort across web, API, mobile, and cloud - paired with disciplined, human-architected software engineering built for production, not vibe-coded.
            </motion.p>

            <motion.div
              className="hero-cta-group"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
              style={{ justifyContent: "flex-start" }}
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

            <div className="hero-proof-row">
              <span>Hybrid VA/PT (Tool + Manual)</span>
              <span>Engineered, Not Vibe-Coded</span>
              <span>Signed RoE &amp; NDA</span>
            </div>
          </div>

          <div className="hero-split-right">
            <CyberActionSpiral compact />
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. SEMI-CIRCLE ARC PRACTICE SELECTOR (UNIFIED DOME)
          ===================================================================== */}
      <PracticeArcSelector domains={PRACTICE_DOMAINS} />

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
                Hybrid VA/PT (Tool + Manual Effort)
              </h3>
              <p style={{ fontSize: "14px", color: "#9aa3b2", lineHeight: 1.6, margin: 0 }}>
                A hybrid approach pairing trusted tools (Kali Linux, Burp Suite) for thorough VA with dedicated manual effort for PT to verify every exploit path and eliminate false positives.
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
          4. ENGAGEMENT LIFECYCLE (DIRECTIONAL SCROLL SLIDE: IN LEFT / OUT RIGHT)
          ===================================================================== */}
      <EngagementLifecycleSection steps={METHODOLOGY_STEPS} />

      {/* =====================================================================
          5. INNOVATIVE STANDARDS & FRAMEWORKS LEDGER (NO BOXES)
          ===================================================================== */}
      <StandardsLedgerSection frameworks={CORE_FRAMEWORKS} />

      {/* =====================================================================
          6. ENGINEERING & DEVELOPMENT (LEFT/RIGHT SCROLL CHOREOGRAPHY)
          ===================================================================== */}
      <EngineeringShowcaseSection />

      {/* =====================================================================
          7. FINAL SECTION BEFORE FOOTER: EXECUTIVE INQUIRY FORM (OPTION A)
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
