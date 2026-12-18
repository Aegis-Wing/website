"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { CORE_FRAMEWORKS } from "./lib/standards-data";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import TurnstileWidget from "./components/TurnstileWidget";

const threatTargets = [
  {
    id: "web_vapt",
    title: "01. Web Application Penetration Testing",
    label: "Web Application VAPT",
    standards: "OWASP WSTG v4.2 Â· OWASP ASVS L2 Â· OWASP Top 10",
    vectors: "BOLA, IDOR, SSRF, Broken Auth, SQLi, Business Logic",
    accessModel: "Grey-box Credentials or Black-box External Perimeter",
    duration: "5-10 Business Days",
    deliverables: "Exec Report + Reproducible PoCs + Retest",
    serviceCode: "web_vapt",
    summary:
      "Systematic penetration testing evaluating all authentication boundaries, business logic, session controls, and input handling.",
  },
  {
    id: "api_vapt",
    title: "02. API & Microservices",
    label: "API & Microservices Security",
    standards: "OWASP API Security Top 10:2023 Â· OWASP WSTG",
    vectors: "Broken Object Level Auth, Unrestricted Resource Consumption, Mass Assignment",
    accessModel: "REST, GraphQL, gRPC Schema & Token Access",
    duration: "4-8 Business Days",
    deliverables: "Endpoint Matrix + PoC Requests + Fixes",
    serviceCode: "api_vapt",
    summary:
      "Deep-tier API security assessments probing object authorization, rate limiting, token forgery, and tenant boundary leakage.",
  },
  {
    id: "mobile_vapt",
    title: "03. Mobile App (iOS & Android)",
    label: "Mobile Application VAPT",
    standards: "OWASP MASVS v2.0 Â· OWASP MASTG Â· MASWE",
    vectors: "Insecure Local Storage, Cryptography Weaknesses, Reverse Engineering, IPC Flaws",
    accessModel: "IPA & APK Binary Testing, MitM Interception",
    duration: "5-10 Business Days",
    deliverables: "MASVS Findings + Screenshots + Patch Guide",
    serviceCode: "mobile_vapt",
    summary:
      "Static binary reverse engineering and dynamic run-time instrumentation to identify mobile privacy, keychain, and transport flaws.",
  },
  {
    id: "cloud_infra",
    title: "04. Cloud Configuration (AWS, Azure, GCP)",
    label: "Cloud Architecture & Tenant Hardening",
    standards: "CIS Benchmarks Level 1 and 2 Â· CSA Cloud Controls Matrix",
    vectors: "IAM Privilege Escalation, S3 Bucket ACLs, Insecure Security Groups, Metadata SSRF",
    accessModel: "Audited Read-Only Tenant IAM Role",
    duration: "3-7 Business Days",
    deliverables: "CIS Misconfig Register + Hardening Snippets",
    serviceCode: "cloud_infra",
    summary:
      "Hardening cloud perimeter configurations, IAM least-privilege policies, secret management, and network exposure.",
  },
  {
    id: "red_team",
    title: "05. Red Team Simulation",
    label: "Adversarial Red Team Simulation",
    standards: "MITRE ATT&CK Framework Â· NIST SP 800-115",
    vectors: "External Perimeter Breach, EDR Bypass, Lateral Movement, Active Directory Pivot",
    accessModel: "Scenario-based Black-box with Signed Rules of Engagement",
    duration: "2-4 Weeks",
    deliverables: "Attack Path Narrative + Detection Gaps + Debrief",
    serviceCode: "red_team",
    summary:
      "Full-scope objective-driven adversarial simulation testing incident response detection and defensive perimeter resilience.",
  },
];

export default function Home() {
  const [navVisible, setNavVisible] = useState(true);
  const [entries, setEntries] = useState([]);
  const [reportState, setReportState] = useState("Loading CISA KEV catalogâ€¦");
  const [refreshing, setRefreshing] = useState(false);
  const [reportRequest, setReportRequest] = useState(0);
  const [formStatus, setFormStatus] = useState({ type: "", text: "", ref: "" });
  const [sending, setSending] = useState(false);
  const [query, setQuery] = useState("");
  const [copiedMail, setCopiedMail] = useState(false);

  // Offensive Security Target Configurator State
  const [selectedTarget, setSelectedTarget] = useState(threatTargets[0]);

  // Canvas and Telemetry Viewport State
  const [activeCanvasTab, setActiveCanvasTab] = useState("vapt_scanner");

  // Homepage Standards Matrix Filter
  const [standardsFilter, setStandardsFilter] = useState("ALL");

  // Quick Scoping Form State
  const [quickForm, setQuickForm] = useState({
    name: "",
    email: "",
    company: "",
    service: "web_vapt",
    timeline: "within_2_4_weeks",
    nda_required: false,
    message: "",
    consent: false,
    bot_field: "",
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [submittedRef, setSubmittedRef] = useState(null);
  const [submittedDetails, setSubmittedDetails] = useState(null);
  const [turnstileToken, setTurnstileToken] = useState("");

  const previousY = useRef(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 36 || y < previousY.current - 5) setNavVisible(true);
      else if (y > previousY.current + 5) setNavVisible(false);
      previousY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    let alive = true;
    const loadReports = async () => {
      setRefreshing(true);
      setReportState("Loading CISA KEV catalogâ€¦");
      try {
        const response = await fetch("/api/v1/cisa-kev", { cache: "no-store" });
        if (!response.ok) throw new Error("CISA catalog unavailable");
        const catalog = await response.json();
        const latest = Array.isArray(catalog.vulnerabilities)
          ? catalog.vulnerabilities.slice(0, 10)
          : [];
        if (alive && latest.length > 0) {
          setEntries(latest);
          const label =
            catalog.source === "live_cached"
              ? "CISA cached feed"
              : "CISA verified snapshot";
          const updatedDate = catalog.lastUpdated
            ? new Date(catalog.lastUpdated).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })
            : "current";
          setReportState(`${label} Â· Updated ${updatedDate}`);
        }
      } catch {
        if (alive) {
          setReportState("CISA watch refresh queued. Please retry shortly.");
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

  const filteredEntries = entries
    .filter((entry) =>
      [entry.cveID, entry.vendorProject, entry.product, entry.vulnerabilityName].some((val) =>
        String(val || "").toLowerCase().includes(query.trim().toLowerCase())
      )
    )
    .slice(0, 4);

  const copyEmail = () => {
    navigator.clipboard.writeText("contact@aegiswing.com");
    setCopiedMail(true);
    setTimeout(() => setCopiedMail(false), 2400);
  };

  const handleTargetChange = (target) => {
    setSelectedTarget(target);
    setQuickForm((prev) => ({ ...prev, service: target.serviceCode }));
  };

  const handleInputChange = (field, value) => {
    setQuickForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (formStatus.text) {
      setFormStatus({ type: "", text: "", ref: "" });
    }
  };

  const submitEnquiry = async (event) => {
    event.preventDefault();

    // Client-side validation: these basic fields are enough to work!
    const errors = {};
    const trimmedName = (quickForm.name || "").trim();
    const trimmedEmail = (quickForm.email || "").trim();
    const trimmedCompany = (quickForm.company || "").trim();

    if (!trimmedName) {
      errors.name = "Full name is required.";
    } else if (trimmedName.length < 2) {
      errors.name = "Name must be at least 2 characters.";
    }

    if (!trimmedEmail) {
      errors.email = "Business email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = "Please enter a valid email address (e.g. name@company.com).";
    }

    if (!trimmedCompany) {
      errors.company = "Company name is required.";
    }

    if (!quickForm.consent) {
      errors.consent = "Please acknowledge the Privacy Policy to proceed.";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFormStatus({
        type: "error",
        text: "Please correct the highlighted fields above.",
      });
      return;
    }

    setSending(true);
    setFormStatus({ type: "loading", text: "Recording security inquiryâ€¦" });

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
        timeline: quickForm.timeline || "within_2_4_weeks",
        objectives: (quickForm.message || "").trim(),
        tech_stack: [],
      },
      nda_required: quickForm.nda_required ? "yes" : "unsure",
      privacy_acknowledgement: {
        accepted: quickForm.consent,
      },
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
        if (data.errors) {
          const serverErrors = {};
          if (data.errors["contact.full_name"]) serverErrors.name = data.errors["contact.full_name"];
          if (data.errors["contact.business_email"]) serverErrors.email = data.errors["contact.business_email"];
          if (data.errors["contact.company_name"]) serverErrors.company = data.errors["contact.company_name"];
          if (data.errors["privacy_acknowledgement.accepted"]) serverErrors.consent = data.errors["privacy_acknowledgement.accepted"];
          setFieldErrors(serverErrors);
        }
        throw new Error(data.message || "Failed to submit inquiry.");
      }

      setSubmittedRef(data.reference);
      setSubmittedDetails({
        name: trimmedName,
        email: trimmedEmail,
        company: trimmedCompany,
        service: quickForm.service,
      });
      setFormStatus({
        type: "success",
        text: `Inquiry registered successfully. Reference ID: ${data.reference}`,
        ref: data.reference,
      });
    } catch (err) {
      setFormStatus({
        type: "error",
        text: err.message || "Failed to submit. Please reach out to contact@aegiswing.com directly.",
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
          HERO SECTION (MIDNIGHT + LIGHTNING COBALT + ACID LIME 3D)
          ===================================================================== */}
      <motion.section
        className="hero"
        id="top"
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Subtle Cyber Grid & Moving Beams */}
        <div className="cyber-lines-overlay" aria-hidden="true">
          <div className="cyber-grid-mesh" />
          <div className="moving-laser-h track-1" />
          <div className="moving-laser-h track-2" />
          <div className="moving-laser-v track-v1" />
          <div className="moving-laser-v track-v2" />
          <div className="radar-sweep-bar" />
        </div>

        <div className="hero-glow" aria-hidden="true" />

        <div
          className="hero-pill-badge"
          style={{
            borderColor: "rgba(59, 130, 246, 0.38)",
            background: "rgba(11, 17, 34, 0.78)",
          }}
        >
          <span
            className="hero-pill-dot"
            style={{ background: "#b8ff00", boxShadow: "0 0 12px #b8ff00" }}
          />
          <span style={{ color: "#e2e8f0" }}>
            AEGIS WING SECURITY SOLUTIONS Â· NEXT-GEN SECURITY &amp; ENGINEERING
          </span>
        </div>

        <h1 className="hero-title mask-reveal" style={{ letterSpacing: "-0.03em" }}>
          <span>Built by the </span>
          <span className="text-cobalt">Next Gen.</span>
          <br />
          <span>Driven by </span>
          <span className="text-lime">Reputation.</span>
        </h1>

        <p
          className="hero-subtitle mask-reveal mask-reveal-delay-1"
          style={{ color: "#b6c2dc", maxWidth: "60ch", textWrap: "balance" }}
        >
          Manual-precision VAPT for Web, API, Mobile, Cloud, and Source Code - backed by full-stack engineering. Proof over promises, zero shortcuts.
        </p>

        <div className="hero-cta-group">
          <Link
            className="btn-3d-lime"
            href="/request-assessment?service=web_vapt"
            style={{ padding: "14px 30px", fontSize: "14px" }}
          >
            Book an Assessment â†’
          </Link>
          <a
            className="btn-3d-cobalt"
            href="/aegis-wing-security-solutions-corporate-deck.pdf"
            download
            style={{ padding: "14px 26px", fontSize: "14px" }}
          >
            Download Corporate Deck â†“
          </a>
          <a
            className="btn-3d-glass"
            href="#standards-matrix"
            style={{ padding: "14px 24px", fontSize: "14px" }}
          >
            Explore Standards â†“
          </a>
        </div>

        {/* ===================================================================
            STRAIGHTFORWARD OFFENSIVE SECURITY TARGET CONFIGURATOR
            (REPLACING THE AI PROMPT BAR FLUFF)
            =================================================================== */}
        <div className="threat-config-wrapper" id="vapt">
          <div className="threat-config-card border-beam-box">
            <div className="threat-config-header">
              <span className="threat-config-title">
                <span>âš¡</span> ACTIVE ATTACK SURFACE CONFIGURATOR
              </span>
              <span style={{ fontSize: "11px", fontFamily: "var(--mono)", color: "var(--text-muted)" }}>
                SELECT TARGET ESTATE TO INSPECT METHODOLOGY
              </span>
            </div>

            {/* Target Selectors with Shared-Element Gliding Highlight */}
            <div className="threat-selector-chips">
              {threatTargets.map((target) => {
                const isSelected = selectedTarget.id === target.id;
                return (
                  <button
                    type="button"
                    key={target.id}
                    className={`threat-chip-btn ${isSelected ? "active" : ""}`}
                    onClick={() => handleTargetChange(target)}
                    style={{ position: "relative", overflow: "hidden", minHeight: "44px" }}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="activeTargetPill"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        style={{
                          position: "absolute",
                          inset: 0,
                          borderRadius: "inherit",
                          background: "linear-gradient(135deg, rgba(37, 99, 235, 0.34) 0%, rgba(184, 255, 0, 0.16) 100%)",
                          border: "1px solid rgba(184, 255, 0, 0.55)",
                          zIndex: 0,
                        }}
                      />
                    )}
                    <span style={{ position: "relative", zIndex: 1 }}>{target.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Live Technical Parameters Display */}
            <div className="threat-details-grid">
              <div className="threat-detail-col">
                <span className="threat-detail-label">STANDARDS & GUIDANCE</span>
                <span className="threat-detail-val" style={{ color: "#60a5fa" }}>
                  {selectedTarget.standards}
                </span>
                <span className="threat-detail-sub">Rigorous procedural testing criteria</span>
              </div>

              <div className="threat-detail-col">
                <span className="threat-detail-label">SIMULATED ATTACK VECTORS</span>
                <span className="threat-detail-val" style={{ color: "#60a5fa" }}>
                  {selectedTarget.vectors}
                </span>
                <span className="threat-detail-sub">Real-world adversary exploitation</span>
              </div>

              <div className="threat-detail-col">
                <span className="threat-detail-label">AUTHORIZATION &amp; ACCESS MODEL</span>
                <span className="threat-detail-val" style={{ color: "#ffffff" }}>
                  {selectedTarget.accessModel}
                </span>
                <span className="threat-detail-sub">Signed Rules of Engagement (RoE)</span>
              </div>

              <div className="threat-detail-col">
                <span className="threat-detail-label">TYPICAL DURATION &amp; DELIVERABLES</span>
                <span className="threat-detail-val" style={{ color: "#b8ff00" }}>
                  {selectedTarget.duration}
                </span>
                <span className="threat-detail-sub">{selectedTarget.deliverables}</span>
              </div>
            </div>

            <div className="threat-config-footer">
              <p style={{ margin: 0, fontSize: "13px", color: "#a1a1aa", textAlign: "left", maxWidth: "620px" }}>
                {selectedTarget.summary}
              </p>
              <Link
                href={`/request-assessment?service=${selectedTarget.serviceCode}`}
                className="pill-primary-btn"
                style={{ padding: "10px 20px", fontSize: "12px", background: "#2563eb", color: "#ffffff", borderColor: "#2563eb" }}
              >
                Scope This Engagement â†’
              </Link>
            </div>
          </div>
        </div>

        {/* ===================================================================
            INTERACTIVE SECURITY TELEMETRY CANVAS & STANDARDS INSPECTOR
            =================================================================== */}
        <div className="canvas-preview-wrapper">
          <div className="canvas-preview-card">
            <div className="canvas-toolbar">
              <div className="canvas-window-dots">
                <span className="canvas-dot red" />
                <span className="canvas-dot yellow" />
                <span className="canvas-dot green" />
              </div>

              <div className="canvas-tabs">
                <button
                  type="button"
                  className={`canvas-tab-btn ${activeCanvasTab === "vapt_scanner" ? "active" : ""}`}
                  onClick={() => setActiveCanvasTab("vapt_scanner")}
                >
                  VAPT &amp; Threat Telemetry
                </button>
                <button
                  type="button"
                  className={`canvas-tab-btn ${activeCanvasTab === "standards_compliance" ? "active" : ""}`}
                  onClick={() => setActiveCanvasTab("standards_compliance")}
                >
                  Standards Compliance Inspector
                </button>
                <button
                  type="button"
                  className={`canvas-tab-btn ${activeCanvasTab === "code" ? "active" : ""}`}
                  onClick={() => setActiveCanvasTab("code")}
                >
                  Hardened Code &amp; Architecture
                </button>
              </div>

              <div className="canvas-toolbar-actions">
                <span className="canvas-status-tag" style={{ color: "#60a5fa", background: "rgba(37, 99, 235, 0.12)" }}>
                  â— OFFENSIVE OPS ACTIVE
                </span>
              </div>
            </div>

            <div className="canvas-main-viewport">
              {activeCanvasTab === "vapt_scanner" && (
                <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: "24px", minHeight: "380px", textAlign: "left" }}>
                  <div style={{ background: "#141414", border: "1px solid var(--border-strong)", borderRadius: "14px", padding: "24px" }}>
                    <div style={{ font: "700 12px var(--mono)", color: "var(--accent-red)", marginBottom: "14px" }}>
                      OFFENSIVE ATTACK SURFACE TELEMETRY Â· RECENT RUN
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "13px" }}>
                      <div style={{ padding: "12px 14px", background: "#0d152c", borderLeft: "3px solid #b8ff00", borderRadius: "4px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <strong>OWASP WSTG-ATHN-02: Authentication Bypass</strong>
                          <span style={{ font: "10px var(--mono)", color: "#b8ff00" }}>PASSED</span>
                        </div>
                        <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>
                          Rigorous session replay, brute-force limits, and 2FA token boundaries verified.
                        </div>
                      </div>

                      <div style={{ padding: "12px 14px", background: "#0d152c", borderLeft: "3px solid #b8ff00", borderRadius: "4px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <strong>OWASP API1:2023 Broken Object Level Auth (BOLA)</strong>
                          <span style={{ font: "10px var(--mono)", color: "#b8ff00" }}>PASSED</span>
                        </div>
                        <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>
                          Multi-tenant tenant_id isolation enforced across all JSON-RPC &amp; REST routes.
                        </div>
                      </div>

                      <div style={{ padding: "12px 14px", background: "#0d152c", borderLeft: "3px solid var(--accent-red)", borderRadius: "4px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <strong>CIS Benchmark 2.1.5: S3 Bucket Public Access</strong>
                          <span style={{ font: "10px var(--mono)", color: "var(--accent-red)" }}>REMEDIATED</span>
                        </div>
                        <div style={{ fontSize: "11px", color: "var(--accent-red)", marginTop: "2px" }}>
                          Overly permissive IAM policy detected and restricted via least-privilege ACL.
                        </div>
                      </div>
                    </div>
                  </div>

                  <div style={{ background: "#141414", border: "1px solid var(--border-strong)", borderRadius: "14px", padding: "24px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ font: "700 12px var(--mono)", color: "#3b82f6", marginBottom: "14px" }}>
                        SECURITY POSTURE VERIFICATION
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "16px" }}>
                        <div style={{ background: "#0d152c", padding: "14px", borderRadius: "8px" }}>
                          <span style={{ fontSize: "10px", font: "10px var(--mono)", color: "var(--text-muted)" }}>TESTED ENDPOINTS</span>
                          <div style={{ fontSize: "24px", fontWeight: 800, color: "#fff", marginTop: "4px" }}>52 / 52</div>
                        </div>
                        <div style={{ background: "#0d152c", padding: "14px", borderRadius: "8px" }}>
                          <span style={{ fontSize: "10px", font: "10px var(--mono)", color: "var(--text-muted)" }}>POSTURE GRADE</span>
                          <div style={{ fontSize: "24px", fontWeight: 800, color: "#b8ff00", marginTop: "4px" }}>GRADE A+</div>
                        </div>
                      </div>
                      <p style={{ fontSize: "12px", color: "var(--text-secondary)", lineHeight: 1.5, margin: 0 }}>
                        All testing conducted under explicit authorization with comprehensive CWE classification and CVSS vector scoring.
                      </p>
                    </div>

                    <div style={{ marginTop: "20px" }}>
                      <Link
                        href="/request-assessment?service=web_vapt"
                        className="pill-primary-btn"
                        style={{ width: "100%", justifyContent: "center", padding: "12px 18px" }}
                      >
                        Request Penetration Testing Scope â†’
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {activeCanvasTab === "standards_compliance" && (
                <div style={{ background: "#111111", border: "1px solid var(--border-strong)", borderRadius: "14px", padding: "24px", textAlign: "left", minHeight: "380px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
                    <div style={{ font: "700 13px var(--mono)", color: "#3b82f6" }}>
                      ACTIVE STANDARDS CHECKLIST &amp; VERIFICATION MATRIX
                    </div>
                    <Link href="/standards" style={{ fontSize: "11px", fontFamily: "var(--mono)", color: "#fff", textDecoration: "underline" }}>
                      View Full Standards Page â†—
                    </Link>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "14px" }}>
                    <div style={{ background: "#161616", padding: "16px", borderRadius: "10px", border: "1px solid var(--border-subtle)" }}>
                      <span style={{ font: "700 12px var(--mono)", color: "#60a5fa" }}>OWASP WSTG v4.2</span>
                      <h4 style={{ margin: "4px 0 6px", fontSize: "14px", color: "#fff" }}>Web Security Testing Guide</h4>
                      <p style={{ margin: 0, fontSize: "12px", color: "#888" }}>Comprehensive testing for web applications, logic flaws, and input handling.</p>
                    </div>
                    <div style={{ background: "#161616", padding: "16px", borderRadius: "10px", border: "1px solid var(--border-subtle)" }}>
                      <span style={{ font: "700 12px var(--mono)", color: "#b8ff00" }}>OWASP ASVS L2</span>
                      <h4 style={{ margin: "4px 0 6px", fontSize: "14px", color: "#fff" }}>Application Security Verification</h4>
                      <p style={{ margin: 0, fontSize: "12px", color: "#888" }}>Rigorous technical application security controls for high-assurance services.</p>
                    </div>
                    <div style={{ background: "#161616", padding: "16px", borderRadius: "10px", border: "1px solid var(--border-subtle)" }}>
                      <span style={{ font: "700 12px var(--mono)", color: "#60a5fa" }}>CIS BENCHMARKS</span>
                      <h4 style={{ margin: "4px 0 6px", fontSize: "14px", color: "#fff" }}>Cloud &amp; Platform Hardening</h4>
                      <p style={{ margin: 0, fontSize: "12px", color: "#888" }}>Configuration baselines for AWS, Azure, GCP, and Kubernetes clusters.</p>
                    </div>
                    <div style={{ background: "#161616", padding: "16px", borderRadius: "10px", border: "1px solid var(--border-subtle)" }}>
                      <span style={{ font: "700 12px var(--mono)", color: "#60a5fa" }}>NIST SP 800-218</span>
                      <h4 style={{ margin: "4px 0 6px", fontSize: "14px", color: "#fff" }}>Secure Software Development</h4>
                      <p style={{ margin: 0, fontSize: "12px", color: "#888" }}>Integrating secure architecture and supply chain defense throughout the SDLC.</p>
                    </div>
                  </div>
                </div>
              )}

              {activeCanvasTab === "code" && (
                <div style={{ background: "#0b1122", border: "1px solid var(--border-strong)", borderRadius: "14px", padding: "24px", textAlign: "left", font: "12px/1.7 var(--mono)", color: "#949494", minHeight: "380px", overflowY: "auto" }}>
                  <div style={{ color: "#555" }}>/* Aegis Wing Hardened Architecture &amp; Zero-Trust Authorization Model */</div>
                  <div><span style={{ color: "#ff7b72" }}>export default async function</span> <span style={{ color: "#60a5fa" }}>EnterpriseHandler</span>(req, res) &#123;</div>
                  <div style={{ paddingLeft: "20px" }}>
                    <span style={{ color: "#79c0ff" }}>const</span> authContext = <span style={{ color: "#ff7b72" }}>await</span> <span style={{ color: "#60a5fa" }}>verifyCryptographicToken</span>(req.headers.authorization);
                  </div>
                  <div style={{ paddingLeft: "20px" }}>
                    <span style={{ color: "#ff7b72" }}>if</span> (!authContext.isValid || authContext.scope !== <span style={{ color: "#a5d6ff" }}>"tenant:write"</span>) &#123;
                  </div>
                  <div style={{ paddingLeft: "40px" }}>
                    <span style={{ color: "#ff7b72" }}>throw new</span> <span style={{ color: "#60a5fa" }}>BoundaryEnforcementError</span>(<span style={{ color: "#a5d6ff" }}>"OWASP-ASVS-AUTHN-VIOLATION"</span>);
                  </div>
                  <div style={{ paddingLeft: "20px" }}>&#125;</div>
                  <div style={{ paddingLeft: "20px" }}>
                    <span style={{ color: "#79c0ff" }}>const</span> safeData = <span style={{ color: "#ff7b72" }}>await</span> db.query(<span style={{ color: "#a5d6ff" }}>"SELECT id, hash, status FROM accounts WHERE tenant_id = $1"</span>, [authContext.tenantId]);
                  </div>
                  <div style={{ paddingLeft: "20px" }}>
                    <span style={{ color: "#ff7b72" }}>return</span> res.json(&#123; status: <span style={{ color: "#7ee787" }}>200</span>, payload: safeData &#125;);
                  </div>
                  <div>&#125;</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.section>

      {/* =====================================================================
          ENGAGEMENT SNAPSHOT STRIP (3D GLOSSY SQUIRCLES)
          ===================================================================== */}
      <div className="snapshot-strip stage-focus-grid" aria-label="Engagement highlights">
        <div className="glossy-card snapshot-item shake-on-hover">
          <div className="icon-3d-lime" aria-hidden="true">â—Ž</div>
          <div>
            <div style={{ font: "800 15px/1.2 var(--sans)", color: "#ffffff", marginBottom: "4px" }}>
              Our Ideology
            </div>
            <div style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: 1.4 }}>
              Proof over promises. Zero shortcuts. Manual precision over scanner dumps.
            </div>
          </div>
        </div>
        <div className="glossy-card snapshot-item shake-on-hover">
          <div className="icon-3d-cobalt" aria-hidden="true">ðŸ›¡</div>
          <div>
            <div style={{ font: "800 15px/1.2 var(--sans)", color: "#ffffff", marginBottom: "4px" }}>
              Global Standards
            </div>
            <div style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: 1.4 }}>
              OWASP, NIST SP 800-115, MASVS, and CIS-informed testing under signed RoE.
            </div>
          </div>
        </div>
        <div className="glossy-card snapshot-item shake-on-hover">
          <div className="icon-3d-lime" aria-hidden="true">âœ¦</div>
          <div>
            <div style={{ font: "800 15px/1.2 var(--sans)", color: "#ffffff", marginBottom: "4px" }}>
              Direct Team Access
            </div>
            <div style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: 1.4 }}>
              Work directly with our Chennai team: contact@aegiswing.com
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          SECTION: RECOGNIZED STANDARDS & METHODOLOGIES (ON APPLICATION INTERFACE)
          ===================================================================== */}
      <motion.section
        className="standards-section"
        id="standards-matrix"
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -24 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="standards-section-header">
          <span className="form-section-tag">GLOBAL FRAMEWORKS DIRECTORY</span>
          <h2 className="section-title">Standards &amp; Methodologies</h2>
          <p className="section-desc">
            Our offensive assessments and engineering services are strictly informed by recognized global security standards. We select the appropriate methodology based on the client&apos;s risk profile and environment.
          </p>
        </div>

        {/* Filter Toolbar on Home Interface */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px", flexWrap: "wrap", gap: "12px" }}>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <button
              type="button"
              className={`framework-filter-btn ${standardsFilter === "ALL" ? "active" : ""}`}
              onClick={() => setStandardsFilter("ALL")}
            >
              All Frameworks
            </button>
            <button
              type="button"
              className={`framework-filter-btn ${standardsFilter === "OFFENSIVE" ? "active" : ""}`}
              onClick={() => setStandardsFilter("OFFENSIVE")}
            >
              Offensive Testing (OWASP/NIST)
            </button>
            <button
              type="button"
              className={`framework-filter-btn ${standardsFilter === "DEVELOPMENT" ? "active" : ""}`}
              onClick={() => setStandardsFilter("DEVELOPMENT")}
            >
              Secure Engineering (ASVS/SSDF)
            </button>
            <button
              type="button"
              className={`framework-filter-btn ${standardsFilter === "CLOUD" ? "active" : ""}`}
              onClick={() => setStandardsFilter("CLOUD")}
            >
              Cloud Hardening (CIS/CSA)
            </button>
          </div>

          <Link href="/standards" className="bento-link" style={{ color: "#3b82f6" }}>
            View Complete Standards Dossier (15 Standards) â†’
          </Link>
        </div>

        {/* Framework Cards Grid */}
        <div className="frameworks-grid">
          {displayedFrameworks.map((fw) => (
            <div key={fw.id} className="framework-card" style={{ padding: "24px" }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                  <span className="framework-abbr-badge">{fw.abbreviation}</span>
                  <span style={{ fontSize: "11px", fontFamily: "var(--mono)", color: "#71717a" }}>{fw.category}</span>
                </div>
                <h3 className="framework-card-title" style={{ fontSize: "17px", margin: "0 0 6px" }}>{fw.name}</h3>
                <p style={{ fontSize: "13px", color: "#a1a1aa", lineHeight: 1.5, margin: "0 0 16px" }}>{fw.purpose}</p>
              </div>

              <div style={{ borderTop: "1px solid var(--border-subtle)", paddingTop: "12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "11px", color: "#666", fontFamily: "var(--mono)" }}>{fw.versionNote}</span>
                <a
                  href={fw.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="framework-official-link"
                  style={{ marginTop: 0 }}
                >
                  <span>Spec</span>
                  <span aria-hidden="true">â†—</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* =====================================================================
          SECTION: CORE SERVICE CAPABILITIES (OFFENSIVE SECURITY LEADING)
          ===================================================================== */}
      <motion.section
        className="feature-grid-section"
        id="capabilities"
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -24 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="section-header-centered">
          <span className="section-pill-tag">Core Disciplines</span>
          <h2 className="section-title">Offensive Security &amp; Full-Stack Engineering</h2>
          <p className="section-desc">
            We operate across two coordinated disciplines: hunting vulnerabilities through ruthless adversary simulation, and engineering hardened digital applications built to endure.
          </p>
        </div>

        <div className="bento-grid">
          {/* Bento Card 1: VAPT & Offensive Security (PRIORITIZED #1) */}
          <div className="bento-card border-beam-box">
            <div>
              <div className="bento-visual-preview" style={{ background: "rgba(37, 99, 235, 0.05)", borderColor: "rgba(37, 99, 235, 0.2)" }}>
                <div style={{ font: "700 12px var(--mono)", color: "var(--accent-red)", marginBottom: "8px" }}>
                  01 Â· OFFENSIVE SECURITY &amp; VAPT
                </div>
                <div style={{ fontSize: "18px", color: "#fff", fontWeight: 700, margin: "0 0 6px" }}>
                  Web Â· Mobile Â· API Â· Cloud Â· Red Teaming
                </div>
                <div style={{ fontSize: "12px", color: "#a1a1aa" }}>
                  Informed by OWASP WSTG, ASVS, MASTG, and CIS Benchmarks under strict Rules of Engagement.
                </div>
              </div>
              <h3 className="bento-card-title">VAPT &amp; Penetration Testing</h3>
              <p className="bento-card-desc">
                Authorized black-box and grey-box security testing. We simulate real-world attack techniques to discover business logic flaws, privilege escalations, and sensitive data leakage before malicious actors strike.
              </p>
            </div>
            <Link className="bento-link" href="/request-assessment?service=web_vapt" style={{ color: "#60a5fa" }}>
              Scope Offensive Assessment â†’
            </Link>
          </div>

          {/* Bento Card 2: Full-Stack Web Application Development */}
          <div className="bento-card">
            <div>
              <div className="bento-visual-preview">
                <div style={{ font: "700 12px var(--mono)", color: "#3b82f6", marginBottom: "8px" }}>
                  02 Â· SECURE WEB APPLICATIONS
                </div>
                <div style={{ fontSize: "18px", color: "#fff", fontWeight: 700, margin: "0 0 6px" }}>
                  Next.js Â· React Â· Node.js Â· Cloud
                </div>
                <div style={{ fontSize: "12px", color: "#a1a1aa" }}>
                  Multi-tenant SaaS architectures, hardened APIs, and sub-millisecond edge database routing.
                </div>
              </div>
              <h3 className="bento-card-title">Web Application Development</h3>
              <p className="bento-card-desc">
                From initial architecture to high-scale production. We build performant, modular web platforms with clean TypeScript, robust state management, and hardened authorization boundaries.
              </p>
            </div>
            <Link className="bento-link" href="/request-assessment?service=web_app_dev">
              Scope Web App Project â†’
            </Link>
          </div>

          {/* Bento Card 3: Mobile Application Development */}
          <div className="bento-card">
            <div>
              <div className="bento-visual-preview">
                <div style={{ font: "700 12px var(--mono)", color: "#60a5fa", marginBottom: "8px" }}>
                  03 Â· MOBILE ENGINEERING
                </div>
                <div style={{ fontSize: "18px", color: "#fff", fontWeight: 700, margin: "0 0 6px" }}>
                  iOS Â· Android Â· React Native Â· Flutter
                </div>
                <div style={{ fontSize: "12px", color: "#a1a1aa" }}>
                  Engineered with OWASP MASVS baseline controls, biometric authentication, and encrypted storage.
                </div>
              </div>
              <h3 className="bento-card-title">Mobile Application Development</h3>
              <p className="bento-card-desc">
                Native and cross-platform mobile apps for iOS and Android. Engineered with smooth 60fps animations, intuitive gesture navigation, encrypted local keychains, and certified App Store readiness.
              </p>
            </div>
            <Link className="bento-link" href="/request-assessment?service=mobile_app_dev">
              Build Mobile App â†’
            </Link>
          </div>

          {/* Bento Card 4: Website Design & Development */}
          <div className="bento-card">
            <div>
              <div className="bento-visual-preview">
                <div style={{ font: "700 12px var(--mono)", color: "#b8ff00", marginBottom: "8px" }}>
                  04 Â· HIGH-PERFORMANCE WEBSITES
                </div>
                <div style={{ fontSize: "18px", color: "#fff", fontWeight: 700, margin: "0 0 6px" }}>
                  Ultra-Fast Â· Fluid Motion Â· WCAG 2.2
                </div>
                <div style={{ fontSize: "12px", color: "#a1a1aa" }}>
                  Commanding first impressions, responsive typography, and sub-second Time to First Byte.
                </div>
              </div>
              <h3 className="bento-card-title">Website Design &amp; Development</h3>
              <p className="bento-card-desc">
                High-converting websites engineered to elevate brand authority. Fluid interactive elements, headless CMS architecture, zero bloat, and precision responsive layouts across all viewports.
              </p>
            </div>
            <Link className="bento-link" href="/request-assessment?service=website_dev">
              Launch Brand Website â†’
            </Link>
          </div>
        </div>
      </motion.section>

      {/* =====================================================================
          SECTION: SECURITY DESK & CISA LIVE KEV FEED
          ===================================================================== */}
      <motion.section
        className="feature-grid-section"
        id="reports"
        style={{ paddingTop: "0" }}
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -24 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="cisa-dark-panel">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid var(--border-subtle)", paddingBottom: "20px", marginBottom: "20px", flexWrap: "wrap", gap: "16px" }}>
            <div>
              <span style={{ font: "600 11px var(--mono)", color: "var(--accent-red)", letterSpacing: "0.1em" }}>
                SECURITY DESK Â· CISA KEV INTEL
              </span>
              <h3 style={{ margin: "4px 0 0", font: "700 22px var(--sans)", color: "#fff" }}>
                Known Exploited Vulnerabilities Watch
              </h3>
              <p style={{ margin: "4px 0 0", fontSize: "12px", color: "var(--text-muted)" }}>{reportState}</p>
            </div>
            <div style={{ display: "flex", gap: "12px" }}>
              <input
                type="search"
                placeholder="Filter by vendor, product, CVE..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                style={{ background: "#0d152c", border: "1px solid var(--border-strong)", borderRadius: "8px", padding: "8px 14px", color: "#fff", font: "12px var(--sans)", width: "240px" }}
              />
              <button
                type="button"
                className="refresh-button"
                onClick={() => setReportRequest((c) => c + 1)}
                disabled={refreshing}
                style={{ background: "#222", color: "#fff", borderColor: "var(--border-strong)", borderRadius: "8px" }}
              >
                {refreshing ? "Refreshingâ€¦" : "Refresh â†»"}
              </button>
            </div>
          </div>

          <div>
            {filteredEntries.length > 0 ? (
              filteredEntries.map((entry) => (
                <div key={entry.cveID} className="cisa-item-dark">
                  <div style={{ display: "flex", justifyContent: "space-between", font: "11px var(--mono)", marginBottom: "4px" }}>
                    <a
                      href={`https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=${encodeURIComponent(entry.cveID)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "var(--accent-red)", fontWeight: 700 }}
                    >
                      {entry.cveID} â†—
                    </a>
                    <span style={{ color: "var(--text-muted)" }}>Added {entry.dateAdded}</span>
                  </div>
                  <div style={{ font: "600 14px var(--sans)", color: "#fff", marginBottom: "4px" }}>
                    {[entry.vendorProject, entry.product].filter(Boolean).join(" Â· ") || entry.vulnerabilityName}
                  </div>
                  <p style={{ margin: 0, fontSize: "13px", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                    {entry.shortDescription || "See CISA catalog for technical details."}
                  </p>
                </div>
              ))
            ) : (
              <p style={{ color: "var(--text-muted)", padding: "20px 0" }}>No CVE entries match current filter.</p>
            )}
          </div>
        </div>
      </motion.section>

      {/* =====================================================================
          SECTION: DIRECT CONTACT & QUICK ENGAGEMENT
          ===================================================================== */}
      <motion.section
        className="contact-section-dark"
        id="contact"
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -24 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        <div>
          <span style={{ font: "600 11px var(--mono)", color: "var(--accent-red)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
            Direct Engagement &amp; Scoping
          </span>
          <h2 style={{ font: "800 clamp(36px, 4.5vw, 56px)/1.08 var(--sans)", letterSpacing: "-0.03em", color: "#fff", margin: "16px 0 18px" }}>
            Let&apos;s scope your security assessment.
          </h2>
          <p style={{ fontSize: "16px", color: "var(--text-secondary)", lineHeight: 1.65, margin: "0 0 24px" }}>
            Whether you need comprehensive Web, Mobile, and API security testing, cloud configuration hardening, or secure software engineering, our technical leads in Chennai are ready to scope your engagement.
          </p>

          <div className="direct-mail-box">
            <span style={{ font: "600 11px var(--mono)", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em" }}>
              Direct Technical Contact
            </span>
            <div className="direct-mail-address">
              <a href="mailto:contact@aegiswing.com" style={{ color: "#fff", textDecoration: "underline", textUnderlineOffset: "4px" }}>
                contact@aegiswing.com
              </a>
            </div>
            <p style={{ margin: "4px 0 14px", fontSize: "12px", color: "var(--text-muted)" }}>
              Direct inbox for technical inquiries, scoping briefs, and mutual non-disclosure requests.
            </p>
            <button
              type="button"
              className="pill-secondary-btn"
              onClick={copyEmail}
              style={{ padding: "8px 16px", fontSize: "11px" }}
            >
              {copiedMail ? "âœ“ Copied to clipboard" : "Copy email address"}
            </button>
          </div>

          <div style={{ marginTop: "32px" }}>
            <Link href="/request-assessment" className="bento-link" style={{ fontSize: "13px", color: "var(--accent-red)" }}>
              Open Full Multi-Section Enterprise Scoping Portal â†’
            </Link>
          </div>
        </div>

        {/* Quick Project / Scoping Form */}
        <div className="dark-form-card">
          {submittedRef ? (
            <div className="quick-scoping-success-view">
              <div className="success-badge-circle pulse-confirm">âœ“</div>
              <h3 style={{ font: "700 22px var(--sans)", color: "#fff", margin: "16px 0 8px" }}>
                Engagement Scoping Inquiry Received
              </h3>
              <p style={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: 1.6, margin: "0 0 16px" }}>
                Thank you, <strong style={{ color: "#fff" }}>{submittedDetails?.name}</strong>. Your scoping inquiry for <strong style={{ color: "#fff" }}>{submittedDetails?.company}</strong> has been logged.
              </p>
              <div className="reference-pill-code pulse-confirm">
                {submittedRef}
              </div>
              <p style={{ fontSize: "12px", color: "var(--text-muted)", lineHeight: 1.6, margin: "16px 0 24px" }}>
                Our offensive security team will review your objectives and contact you at <strong style={{ color: "#fff" }}>{submittedDetails?.email}</strong> within 24 hours with testing parameters and preliminary Rules of Engagement.
              </p>
              <button
                type="button"
                className="pill-secondary-btn"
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
                  setFieldErrors({});
                  setFormStatus({ type: "", text: "", ref: "" });
                }}
                style={{ padding: "10px 22px", fontSize: "13px" }}
              >
                Submit Another Scoping Inquiry â†º
              </button>
            </div>
          ) : (
            <>
              <h3 style={{ font: "700 20px var(--sans)", color: "#fff", margin: "0 0 6px" }}>Quick Engagement Scoping</h3>
              <p style={{ fontSize: "13px", color: "var(--text-secondary)", margin: "0 0 24px" }}>
                Share your requirements for an immediate scoping estimate.
              </p>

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
                    <label style={{ display: "block", fontSize: "12px", color: "#888", marginBottom: "6px" }}>Your Name *</label>
                    <input
                      className={`dark-input ${fieldErrors.name ? "input-error" : ""}`}
                      required
                      placeholder="e.g. Anandha Krishnan"
                      value={quickForm.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                    />
                    {fieldErrors.name && (
                      <span className="field-error-msg">âš  {fieldErrors.name}</span>
                    )}
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "12px", color: "#888", marginBottom: "6px" }}>Business Email *</label>
                    <input
                      type="email"
                      className={`dark-input ${fieldErrors.email ? "input-error" : ""}`}
                      required
                      placeholder="name@company.com"
                      value={quickForm.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                    />
                    {fieldErrors.email && (
                      <span className="field-error-msg">âš  {fieldErrors.email}</span>
                    )}
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "12px", color: "#888", marginBottom: "6px" }}>Company Name *</label>
                    <input
                      className={`dark-input ${fieldErrors.company ? "input-error" : ""}`}
                      required
                      placeholder="e.g. Acme Corp"
                      value={quickForm.company}
                      onChange={(e) => handleInputChange("company", e.target.value)}
                    />
                    {fieldErrors.company && (
                      <span className="field-error-msg">âš  {fieldErrors.company}</span>
                    )}
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "12px", color: "#888", marginBottom: "6px" }}>Requested Service</label>
                    <select
                      className="dark-select"
                      value={quickForm.service}
                      onChange={(e) => handleInputChange("service", e.target.value)}
                    >
                      <option value="web_vapt">Web Application Penetration Testing (VAPT)</option>
                      <option value="mobile_vapt">Mobile Application VAPT (iOS &amp; Android)</option>
                      <option value="api_vapt">API Penetration Testing</option>
                      <option value="cloud_infra">Cloud Configuration Security (AWS, Azure, GCP)</option>
                      <option value="red_team">Adversarial Red Team Simulation</option>
                      <option value="web_app_dev">Web Application Development</option>
                      <option value="website_dev">Website Design &amp; Development</option>
                      <option value="mobile_app_dev">Mobile Application Development</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "12px", color: "#888", marginBottom: "6px" }}>Target Timeline</label>
                    <select
                      className="dark-select"
                      value={quickForm.timeline}
                      onChange={(e) => handleInputChange("timeline", e.target.value)}
                    >
                      <option value="asap">Immediate (As soon as possible)</option>
                      <option value="within_2_4_weeks">Within 2-4 weeks</option>
                      <option value="within_1_3_months">This Quarter (1-3 months)</option>
                      <option value="planning">Planning / Budgeting stage</option>
                    </select>
                  </div>

                  <div style={{ display: "flex", alignItems: "flex-end", paddingBottom: "8px" }}>
                    <label
                      htmlFor="quick_nda"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        fontSize: "12px",
                        color: "#cbd5e1",
                        cursor: "pointer",
                        minHeight: "36px",
                      }}
                    >
                      <input
                        type="checkbox"
                        id="quick_nda"
                        checked={quickForm.nda_required}
                        onChange={(e) => handleInputChange("nda_required", e.target.checked)}
                        style={{ accentColor: "#b8ff00", width: "16px", height: "16px" }}
                      />
                      <span>Require Mutual NDA before kickoff</span>
                    </label>
                  </div>
                </div>

                <div style={{ marginBottom: "20px" }}>
                  <label style={{ display: "block", fontSize: "12px", color: "#888", marginBottom: "6px" }}>Target Objectives / Scope Details</label>
                  <textarea
                    className="dark-textarea"
                    rows={3}
                    placeholder="Briefly describe your application endpoints, cloud environment, or testing timeline..."
                    value={quickForm.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                  />
                </div>

                <div style={{ marginBottom: "24px" }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                    <input
                      type="checkbox"
                      id="consent"
                      checked={quickForm.consent}
                      onChange={(e) => handleInputChange("consent", e.target.checked)}
                      style={{ marginTop: "3px", accentColor: "#3b82f6" }}
                    />
                    <label htmlFor="consent" style={{ fontSize: "12px", color: "#888", lineHeight: 1.5 }}>
                      I acknowledge the <Link href="/privacy" style={{ color: "#fff", textDecoration: "underline" }}>Privacy Policy</Link> and understand that testing requires authorized scope and rules of engagement.
                    </label>
                  </div>
                  {fieldErrors.consent && (
                    <span className="field-error-msg" style={{ marginLeft: "24px" }}>âš  {fieldErrors.consent}</span>
                  )}
                </div>

                <TurnstileWidget onVerify={setTurnstileToken} />

                <button
                  type="submit"
                  className="btn-3d-lime"
                  disabled={sending}
                  style={{ width: "100%", padding: "15px", fontSize: "14px" }}
                >
                  {sending ? "Submitting Inquiryâ€¦" : "Submit Scoping Inquiry â†’"}
                </button>

                {formStatus.text && !submittedRef && (
                  <div
                    style={{
                      marginTop: "16px",
                      padding: "12px",
                      borderRadius: "8px",
                      fontSize: "12px",
                      background: formStatus.type === "error" ? "rgba(37, 99, 235, 0.15)" : "rgba(184, 255, 0, 0.15)",
                      color: formStatus.type === "error" ? "#60a5fa" : "#b8ff00",
                      border: `1px solid ${formStatus.type === "error" ? "rgba(37, 99, 235, 0.3)" : "rgba(184, 255, 0, 0.3)"}`,
                    }}
                  >
                    {formStatus.text}
                  </div>
                )}
              </form>
            </>
          )}
        </div>
      </motion.section>

      {/* =====================================================================
          CORPORATE DECK: HONEST DELIVERY 3D SPHERE TIMELINE
          ===================================================================== */}
      <motion.section
        style={{ maxWidth: "1180px", margin: "0 auto 72px", padding: "0 24px" }}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <span
            style={{
              font: "700 11px/1 var(--mono)",
              letterSpacing: "0.14em",
              color: "#60a5fa",
              textTransform: "uppercase",
            }}
          >
            EXECUTION &amp; PARTNERSHIP
          </span>
          <h2
            style={{
              fontSize: "clamp(28px, 3.6vw, 44px)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              margin: "12px 0 10px",
            }}
          >
            <span>Honest </span>
            <span className="text-cobalt-lime">Delivery.</span>
            <span> Zero Overpromising.</span>
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "15px", maxWidth: "620px", margin: "0 auto" }}>
            Direct partnership with our Chennai founding team. Proof over promises. Zero shortcuts.
          </p>
        </div>

        <div className="deck-process-grid stage-focus-grid">
          {[
            { num: "01", title: "Realistic Scoping", desc: "Signed Rules of Engagement with clear scope and honest timelines.", variant: "cobalt" },
            { num: "02", title: "Manual Testing", desc: "OWASP, NIST, and CIS-aligned verification over scanner dumps.", variant: "lime" },
            { num: "03", title: "PoCs & Fixes", desc: "CVSS severity ratings, reproducible evidence, and clear code fixes.", variant: "cobalt" },
            { num: "04", title: "Patch Retest", desc: "Closure verification retesting where included in the engagement scope.", variant: "lime" },
          ].map((step) => (
            <div key={step.num} className="glossy-card deck-process-step shake-on-hover">
              <div className={step.variant === "lime" ? "sphere-3d-lime" : "sphere-3d-cobalt"}>
                {step.num}
              </div>
              <h3 style={{ fontSize: "19px", fontWeight: 800, margin: 0, color: "#fff", letterSpacing: "-0.02em" }}>
                {step.title}
              </h3>
              <p style={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: 1.55, margin: 0 }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </motion.section>

      <SiteFooter />
    </main>
  );
}
