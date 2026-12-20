"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import TurnstileWidget from "../components/TurnstileWidget";

const SERVICE_CHOICES = [
  { value: "web_vapt", label: "Web Application VAPT" },
  { value: "mobile_vapt", label: "Mobile Application VAPT (iOS / Android)" },
  { value: "api_vapt", label: "API Security Testing (Standalone Backend)" },
  { value: "cloud_infra", label: "Cloud Configuration & Infrastructure" },
  { value: "red_team", label: "Adversary Simulation / Red Team" },
  { value: "web_app_dev", label: "Web Application Development" },
  { value: "website_dev", label: "Website Development" },
  { value: "mobile_app_dev", label: "Mobile Application Development" },
];

const INITIAL_SCOPING = {
  // Web & Mobile shared
  user_roles: "",
  modules: "",
  pages_count: "",
  in_production: "no",
  uat_access: "yes",
  testing_mode: "grey_box",
  source_code_review: "no",
  mobile_platform: "both",
  // API
  standalone_endpoints: "",
  api_doc_type: "swagger",
  // Cloud & Infra
  cloud_provider: "aws",
  cloud_accounts: "",
  total_ips: "",
  infra_breakdown: "",
};

function RequestAssessmentForm() {
  const searchParams = useSearchParams();
  const initialService = SERVICE_CHOICES.some((s) => s.value === searchParams.get("service"))
    ? searchParams.get("service")
    : "web_vapt";

  const [contact, setContact] = useState({
    full_name: "",
    business_email: "",
    company_name: "",
    phone: "",
    country: "IN",
  });
  const [service, setService] = useState(initialService);
  const [scoping, setScoping] = useState(INITIAL_SCOPING);
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const [botField, setBotField] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState(null);

  const updateContact = (field, value) => {
    setContact((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const updateScoping = (field, value) => {
    setScoping((prev) => ({ ...prev, [field]: value }));
  };

  const buildAssetBreakdown = () => {
    if (service === "web_vapt") {
      return {
        user_roles: scoping.user_roles || "Not specified",
        modules: scoping.modules || "Not specified",
        static_and_dynamic_pages: scoping.pages_count || "Not specified",
        in_production: scoping.in_production,
        uat_access_provided: scoping.uat_access,
        testing_mode: scoping.testing_mode === "black_box" ? "Black-box" : "Grey-box",
        source_code_review: scoping.source_code_review,
      };
    }
    if (service === "mobile_vapt") {
      return {
        platform: scoping.mobile_platform,
        user_roles: scoping.user_roles || "Not specified",
        modules: scoping.modules || "Not specified",
        static_and_dynamic_pages_screens: scoping.pages_count || "Not specified",
        in_production: scoping.in_production,
        uat_access_provided: scoping.uat_access,
        testing_mode: scoping.testing_mode === "black_box" ? "Black-box" : "Grey-box",
        source_code_review: scoping.source_code_review,
      };
    }
    if (service === "api_vapt") {
      return {
        standalone_backend_api_endpoints: scoping.standalone_endpoints || "Not specified",
        documentation_available: scoping.api_doc_type,
      };
    }
    if (service === "cloud_infra") {
      return {
        cloud_provider: scoping.cloud_provider,
        cloud_accounts_or_environments: scoping.cloud_accounts || "Not specified",
        total_ips: scoping.total_ips || "Not specified",
        infrastructure_breakdown: scoping.infra_breakdown || "Not specified",
      };
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");

    const nextErrors = {};
    if (!contact.full_name.trim()) nextErrors.full_name = "Full name is required.";
    if (!contact.business_email.trim()) {
      nextErrors.business_email = "Business email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.business_email.trim())) {
      nextErrors.business_email = "Enter a valid email address.";
    }
    if (!contact.company_name.trim()) nextErrors.company_name = "Company name is required.";
    if (!consent) nextErrors.consent = "Please acknowledge the Privacy Policy to continue.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);

    const payload = {
      contact: {
        full_name: contact.full_name.trim(),
        business_email: contact.business_email.trim().toLowerCase(),
        company_name: contact.company_name.trim(),
        job_title: "Scoping Contact",
        phone: contact.phone.trim() || undefined,
        country: contact.country || "IN",
      },
      assessment: {
        service,
        environment:
          service === "web_vapt" || service === "mobile_vapt"
            ? scoping.in_production === "yes"
              ? "production"
              : "staging"
            : "production",
        access_model:
          service === "web_vapt" || service === "mobile_vapt"
            ? scoping.testing_mode
            : "grey_box",
        timeline: "within_2_4_weeks",
        asset_breakdown: buildAssetBreakdown(),
        objectives: notes.trim(),
        tech_stack: [],
      },
      privacy_acknowledgement: { accepted: consent },
      bot_field: botField,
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
        throw new Error(data.message || "Unable to submit request.");
      }
      setSubmittedRef(data.reference);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setServerError(
        err.message || "Unable to submit right now. Please email contact@aegiswing.com directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const labelStyle = {
    display: "block",
    fontSize: "13px",
    fontWeight: 500,
    color: "#cbd5e1",
    marginBottom: "6px",
  };

  const sectionBoxStyle = {
    background: "#0a0c10",
    border: "1px solid rgba(255, 255, 255, 0.12)",
    padding: "32px",
    marginBottom: "24px",
  };

  return (
    <main className="page-shell">
      <SiteHeader />

      <div style={{ maxWidth: "780px", margin: "0 auto", padding: "132px 24px 96px" }}>
        {submittedRef ? (
          <div style={sectionBoxStyle}>
            <div style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.14em", color: "#60a5fa", marginBottom: "10px" }}>
              SCOPING REQUEST RECEIVED
            </div>
            <h1 style={{ fontSize: "clamp(28px, 4vw, 36px)", fontWeight: 600, color: "#f5f7fa", margin: "0 0 12px" }}>
              Thank you, {contact.full_name}.
            </h1>
            <p style={{ fontSize: "15px", color: "#9aa3b2", lineHeight: 1.65, margin: "0 0 20px" }}>
              Your scoping details for <strong style={{ color: "#f5f7fa" }}>{contact.company_name}</strong> have been sent to our security desk at <strong style={{ color: "#f5f7fa" }}>contact@aegiswing.com</strong>. We will follow up with a clear estimate and next steps.
            </p>
            <div
              style={{
                display: "inline-block",
                padding: "10px 16px",
                border: "1px solid rgba(255,255,255,0.18)",
                fontSize: "13px",
                fontWeight: 600,
                color: "#f5f7fa",
                marginBottom: "24px",
              }}
            >
              Reference ID: {submittedRef}
            </div>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <Link href="/" className="btn-3d-lime">
                Back to Home
              </Link>
              <button
                type="button"
                className="btn-3d-glass"
                onClick={() => {
                  setSubmittedRef(null);
                  setScoping(INITIAL_SCOPING);
                  setNotes("");
                  setConsent(false);
                }}
              >
                Submit another scope
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="honeypot-field" aria-hidden="true">
              <label>
                Leave empty
                <input
                  name="bot_field"
                  tabIndex={-1}
                  autoComplete="off"
                  value={botField}
                  onChange={(e) => setBotField(e.target.value)}
                />
              </label>
            </div>

            <div style={{ marginBottom: "32px" }}>
              <span className="practice-explorer-eyebrow">Scoping Request</span>
              <h1
                style={{
                  fontSize: "clamp(32px, 4.4vw, 46px)",
                  fontWeight: 600,
                  letterSpacing: "-0.03em",
                  color: "#f5f7fa",
                  margin: "0 0 12px",
                  lineHeight: 1.1,
                }}
              >
                Request an Engagement Scope
              </h1>
              <p style={{ fontSize: "15px", color: "#9aa3b2", lineHeight: 1.65, margin: 0 }}>
                Fill in the basic details below so we can prepare an accurate scoping estimate. No live credentials or sensitive targets required.
              </p>
            </div>

            {/* Section A: Contact Details (Simple, no Job Title) */}
            <div style={sectionBoxStyle}>
              <div style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.14em", color: "#60a5fa", marginBottom: "6px" }}>
                SECTION A
              </div>
              <h2 style={{ fontSize: "20px", fontWeight: 600, color: "#f5f7fa", margin: "0 0 22px" }}>
                Contact Details
              </h2>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px", marginBottom: "18px" }}>
                <div>
                  <label style={labelStyle} htmlFor="full_name">Full Name *</label>
                  <input
                    id="full_name"
                    className={`dark-input ${errors.full_name ? "input-error" : ""}`}
                    placeholder="Your name"
                    value={contact.full_name}
                    onChange={(e) => updateContact("full_name", e.target.value)}
                    required
                  />
                  {errors.full_name && <span className="field-error-msg">{errors.full_name}</span>}
                </div>

                <div>
                  <label style={labelStyle} htmlFor="business_email">Email Address *</label>
                  <input
                    id="business_email"
                    type="email"
                    className={`dark-input ${errors.business_email ? "input-error" : ""}`}
                    placeholder="you@company.com"
                    value={contact.business_email}
                    onChange={(e) => updateContact("business_email", e.target.value)}
                    required
                  />
                  {errors.business_email && <span className="field-error-msg">{errors.business_email}</span>}
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px" }}>
                <div>
                  <label style={labelStyle} htmlFor="company_name">Company / Organization *</label>
                  <input
                    id="company_name"
                    className={`dark-input ${errors.company_name ? "input-error" : ""}`}
                    placeholder="Company name"
                    value={contact.company_name}
                    onChange={(e) => updateContact("company_name", e.target.value)}
                    required
                  />
                  {errors.company_name && <span className="field-error-msg">{errors.company_name}</span>}
                </div>

                <div>
                  <label style={labelStyle} htmlFor="phone">Phone Number (optional)</label>
                  <input
                    id="phone"
                    type="tel"
                    className="dark-input"
                    placeholder="+91 98765 43210"
                    value={contact.phone}
                    onChange={(e) => updateContact("phone", e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Section B: Simple Tailored Scoping */}
            <div style={sectionBoxStyle}>
              <div style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.14em", color: "#60a5fa", marginBottom: "6px" }}>
                SECTION B
              </div>
              <h2 style={{ fontSize: "20px", fontWeight: 600, color: "#f5f7fa", margin: "0 0 22px" }}>
                Basic Scoping Details
              </h2>

              <div style={{ marginBottom: "24px" }}>
                <label style={labelStyle} htmlFor="service_select">Service Needed *</label>
                <select
                  id="service_select"
                  className="dark-select"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                >
                  {SERVICE_CHOICES.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Web Application & Mobile Application Scoping */}
              {(service === "web_vapt" || service === "mobile_vapt") && (
                <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                  {service === "mobile_vapt" && (
                    <div>
                      <label style={labelStyle} htmlFor="mobile_platform">Platform</label>
                      <select
                        id="mobile_platform"
                        className="dark-select"
                        value={scoping.mobile_platform}
                        onChange={(e) => updateScoping("mobile_platform", e.target.value)}
                      >
                        <option value="both">Both Android &amp; iOS</option>
                        <option value="android">Android only</option>
                        <option value="ios">iOS only</option>
                      </select>
                    </div>
                  )}

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px" }}>
                    <div>
                      <label style={labelStyle} htmlFor="user_roles">Number of user roles (approx.)</label>
                      <input
                        id="user_roles"
                        className="dark-input"
                        placeholder="e.g. 3 (Admin, Staff, User)"
                        value={scoping.user_roles}
                        onChange={(e) => updateScoping("user_roles", e.target.value)}
                      />
                    </div>
                    <div>
                      <label style={labelStyle} htmlFor="modules">Number of modules (approx.)</label>
                      <input
                        id="modules"
                        className="dark-input"
                        placeholder="e.g. 8 modules"
                        value={scoping.modules}
                        onChange={(e) => updateScoping("modules", e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={labelStyle} htmlFor="pages_count">
                      Number of static and dynamic {service === "mobile_vapt" ? "screens / pages" : "pages"} (approx.)
                    </label>
                    <input
                      id="pages_count"
                      className="dark-input"
                      placeholder="e.g. 10 static, 25 dynamic"
                      value={scoping.pages_count}
                      onChange={(e) => updateScoping("pages_count", e.target.value)}
                    />
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px" }}>
                    <div>
                      <label style={labelStyle} htmlFor="in_production">Is the application in production yet?</label>
                      <select
                        id="in_production"
                        className="dark-select"
                        value={scoping.in_production}
                        onChange={(e) => updateScoping("in_production", e.target.value)}
                      >
                        <option value="yes">Yes, already live</option>
                        <option value="no">No, pre-production / staging</option>
                      </select>
                    </div>

                    <div>
                      <label style={labelStyle} htmlFor="uat_access">Will you provide UAT access?</label>
                      <select
                        id="uat_access"
                        className="dark-select"
                        value={scoping.uat_access}
                        onChange={(e) => updateScoping("uat_access", e.target.value)}
                      >
                        <option value="yes">Yes</option>
                        <option value="no">No</option>
                      </select>
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px" }}>
                    <div>
                      <label style={labelStyle} htmlFor="testing_mode">Testing approach</label>
                      <select
                        id="testing_mode"
                        className="dark-select"
                        value={scoping.testing_mode}
                        onChange={(e) => updateScoping("testing_mode", e.target.value)}
                      >
                        <option value="grey_box">Grey-box (with test credentials)</option>
                        <option value="black_box">Black-box (external only)</option>
                      </select>
                    </div>

                    <div>
                      <label style={labelStyle} htmlFor="source_code_review">Need source code review as well?</label>
                      <select
                        id="source_code_review"
                        className="dark-select"
                        value={scoping.source_code_review}
                        onChange={(e) => updateScoping("source_code_review", e.target.value)}
                      >
                        <option value="no">No</option>
                        <option value="yes">Yes, include in scope</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* API Endpoints Scoping */}
              {service === "api_vapt" && (
                <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                  <p style={{ fontSize: "13px", color: "#9aa3b2", lineHeight: 1.6, margin: 0, padding: "12px 14px", border: "1px solid rgba(59,130,246,0.28)", background: "rgba(37,99,235,0.06)" }}>
                    Count only <strong style={{ color: "#f5f7fa" }}>standalone backend API endpoints</strong> that are not exposed through the frontend and require separate testing.
                  </p>

                  <div>
                    <label style={labelStyle} htmlFor="standalone_endpoints">
                      Total number of standalone backend API endpoints
                    </label>
                    <input
                      id="standalone_endpoints"
                      className="dark-input"
                      placeholder="e.g. 40 endpoints"
                      value={scoping.standalone_endpoints}
                      onChange={(e) => updateScoping("standalone_endpoints", e.target.value)}
                    />
                  </div>

                  <div>
                    <label style={labelStyle} htmlFor="api_doc_type">
                      What documentation can you share for testing?
                    </label>
                    <select
                      id="api_doc_type"
                      className="dark-select"
                      value={scoping.api_doc_type}
                      onChange={(e) => updateScoping("api_doc_type", e.target.value)}
                    >
                      <option value="swagger">Swagger / OpenAPI document</option>
                      <option value="postman">Postman collection</option>
                      <option value="json">JSON file</option>
                      <option value="not_ready">Will share later</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Cloud Configuration & Infrastructure Scoping */}
              {service === "cloud_infra" && (
                <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px" }}>
                    <div>
                      <label style={labelStyle} htmlFor="cloud_provider">
                        Cloud provider where the application is hosted
                      </label>
                      <select
                        id="cloud_provider"
                        className="dark-select"
                        value={scoping.cloud_provider}
                        onChange={(e) => updateScoping("cloud_provider", e.target.value)}
                      >
                        <option value="aws">AWS</option>
                        <option value="azure">Microsoft Azure</option>
                        <option value="gcp">Google Cloud (GCP)</option>
                        <option value="multi_cloud">Multi-cloud / On-prem / Other</option>
                      </select>
                    </div>

                    <div>
                      <label style={labelStyle} htmlFor="cloud_accounts">
                        Number of cloud accounts / environments
                      </label>
                      <input
                        id="cloud_accounts"
                        className="dark-input"
                        placeholder="e.g. 2 (Prod + Staging)"
                        value={scoping.cloud_accounts}
                        onChange={(e) => updateScoping("cloud_accounts", e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={labelStyle} htmlFor="total_ips">
                      Total number of IPs (infrastructure)
                    </label>
                    <input
                      id="total_ips"
                      className="dark-input"
                      placeholder="e.g. 35 total IPs"
                      value={scoping.total_ips}
                      onChange={(e) => updateScoping("total_ips", e.target.value)}
                    />
                    <span style={{ display: "block", fontSize: "12px", color: "#6e7889", marginTop: "6px" }}>
                      Include firewalls, switches, servers, and endpoints such as laptops or desktops.
                    </span>
                  </div>

                  <div>
                    <label style={labelStyle} htmlFor="infra_breakdown">
                      Breakdown (optional)
                    </label>
                    <input
                      id="infra_breakdown"
                      className="dark-input"
                      placeholder="e.g. 2 firewalls, 4 switches, 5 servers, 24 laptops/desktops"
                      value={scoping.infra_breakdown}
                      onChange={(e) => updateScoping("infra_breakdown", e.target.value)}
                    />
                  </div>
                </div>
              )}

              {/* Notes (Always available, optional) */}
              <div style={{ marginTop: "22px" }}>
                <label style={labelStyle} htmlFor="notes">Additional Notes (optional)</label>
                <textarea
                  id="notes"
                  className="dark-textarea"
                  rows={3}
                  placeholder="Anything else we should know about your scope or timeline…"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              {/* Privacy Consent */}
              <div style={{ marginTop: "22px" }}>
                <label style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "13px", color: "#9aa3b2", lineHeight: 1.5, cursor: "pointer" }}>
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => {
                      setConsent(e.target.checked);
                      if (errors.consent) setErrors((prev) => ({ ...prev, consent: undefined }));
                    }}
                    style={{ marginTop: "3px", accentColor: "#2563eb" }}
                  />
                  <span>
                    I acknowledge the{" "}
                    <Link href="/privacy" style={{ color: "#f5f7fa", textDecoration: "underline" }}>
                      Privacy Policy
                    </Link>{" "}
                    and understand that active testing begins only after written authorization and agreed scope.
                  </span>
                </label>
                {errors.consent && <span className="field-error-msg">{errors.consent}</span>}
              </div>

              <TurnstileWidget onVerify={setTurnstileToken} />

              {serverError && (
                <div style={{ marginTop: "16px", padding: "12px", fontSize: "13px", color: "#fca5a5", border: "1px solid rgba(248,113,113,0.3)", background: "rgba(127,29,29,0.2)" }}>
                  {serverError}
                </div>
              )}

              <div style={{ marginTop: "26px" }}>
                <button
                  type="submit"
                  className="btn-3d-lime"
                  disabled={submitting}
                  style={{ width: "100%", padding: "14px", fontSize: "14px" }}
                >
                  {submitting ? "Submitting…" : "Submit Scoping Request →"}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>

      <SiteFooter />
    </main>
  );
}

export default function RequestAssessmentPage() {
  return (
    <Suspense
      fallback={
        <div style={{ minHeight: "100vh", background: "#050608", color: "#f5f7fa", display: "flex", alignItems: "center", justifyContent: "center" }}>
          Loading scoping form…
        </div>
      }
    >
      <RequestAssessmentForm />
    </Suspense>
  );
}
