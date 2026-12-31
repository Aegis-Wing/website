"use client";

import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { HeadlineReveal, Reveal, MagneticWrap } from "../components/Reveal";

const LINKEDIN_JOBS_URL = "https://www.linkedin.com/company/aegiswing/jobs/";

const AREAS = [
  {
    title: "Penetration Testing",
    subject: "Careers - Penetration Testing",
    desc: "Manual web, API, mobile, and cloud security assessments grounded in OWASP, NIST, and CIS methodologies.",
  },
  {
    title: "Application Security",
    subject: "Careers - Application Security",
    desc: "Secure source code review, threat modeling, and helping engineering teams fix root causes cleanly.",
  },
  {
    title: "Full-Stack Engineering",
    subject: "Careers - Full-Stack Engineering",
    desc: "Building fast, maintainable web and mobile products engineered with security from day one.",
  },
  {
    title: "Internships",
    subject: "Careers - Internship",
    desc: "Hands-on mentorship for curious students and early-career builders who want real-world offensive security or engineering depth.",
  },
];

const TRAITS = [
  "Genuine curiosity for how systems break and how to harden them",
  "Strong technical fundamentals over memorized checklists",
  "Ownership mindset in a small, team-driven environment",
  "Willingness to learn continuously and communicate clearly",
];

export default function CareersPage() {
  return (
    <main className="page-shell">
      <SiteHeader />

      {/* Hero */}
      <section style={{ position: "relative", maxWidth: "1120px", margin: "0 auto", padding: "148px 24px 64px", overflow: "hidden" }}>
        <div className="hero-aurora" aria-hidden="true" />
        <div style={{ position: "relative", zIndex: 1 }}>
          <span className="practice-explorer-eyebrow">Explore Careers</span>
          <HeadlineReveal
            text="Building a team of curious security minds and engineers."
            style={{
              fontSize: "clamp(34px, 4.6vw, 54px)",
              fontWeight: 600,
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
              color: "#f5f7fa",
              maxWidth: "24ch",
              margin: "0 0 20px",
            }}
          />
          <p style={{ fontSize: "17px", lineHeight: 1.7, color: "#9aa3b2", maxWidth: "60ch", margin: 0 }}>
            We value depth, curiosity, and pride in craft. Whether you break applications, review code, or build resilient software, we&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* What We Look For */}
      <section style={{ maxWidth: "1120px", margin: "0 auto 72px", padding: "0 24px" }}>
        <Reveal>
          <div style={{ background: "#0a0c10", border: "1px solid rgba(255,255,255,0.12)", padding: "32px 36px" }}>
            <span className="practice-explorer-eyebrow">What We Look For</span>
            <ul style={{ margin: "12px 0 0", paddingLeft: "20px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "14px 32px", color: "#cbd5e1", fontSize: "15px", lineHeight: 1.6 }}>
              {TRAITS.map((trait) => (
                <li key={trait}>{trait}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* Practice Areas */}
      <section style={{ maxWidth: "1120px", margin: "0 auto 72px", padding: "0 24px" }}>
        <Reveal>
          <div style={{ borderBottom: "1px solid rgba(255,255,255,0.12)", paddingBottom: "18px", marginBottom: "28px" }}>
            <span className="practice-explorer-eyebrow">Disciplines</span>
            <h2 className="practice-explorer-title">Areas we hire and mentor in</h2>
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "20px" }}>
          {AREAS.map((area, i) => (
            <Reveal key={area.title} delay={0.12 + i * 0.07}>
              <article className="about-pillar-card" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
                <h3 style={{ fontSize: "18px", fontWeight: 600, color: "#f5f7fa", margin: "0 0 10px" }}>
                  {area.title}
                </h3>
                <p style={{ fontSize: "14px", color: "#9aa3b2", lineHeight: 1.6, margin: "0 0 20px", flex: 1 }}>
                  {area.desc}
                </p>
                <div style={{ display: "flex", gap: "14px", alignItems: "center", flexWrap: "wrap" }}>
                  <a
                    href={LINKEDIN_JOBS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontSize: "13px", fontWeight: 600, color: "#60a5fa" }}
                  >
                    LinkedIn Jobs <span className="arrow-nudge-icon">↗</span>
                  </a>
                  <span style={{ color: "#475569" }}>·</span>
                  <a
                    href={`mailto:contact@aegiswing.com?subject=${encodeURIComponent(area.subject)}`}
                    style={{ fontSize: "13px", fontWeight: 500, color: "#cbd5e1" }}
                  >
                    Email Resume →
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Direct Application Box */}
      <section style={{ maxWidth: "1120px", margin: "0 auto 96px", padding: "0 24px" }}>
        <Reveal>
          <div style={{ background: "#0a0c10", border: "1px solid rgba(255,255,255,0.12)", padding: "40px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "24px", flexWrap: "wrap" }}>
            <div style={{ maxWidth: "60ch" }}>
              <span className="practice-explorer-eyebrow">Direct Application</span>
              <h2 style={{ fontSize: "clamp(22px, 2.8vw, 30px)", fontWeight: 600, color: "#f5f7fa", margin: "0 0 10px" }}>
                Send your resume directly to our team
              </h2>
              <p style={{ fontSize: "14px", color: "#9aa3b2", lineHeight: 1.65, margin: 0 }}>
                Email <strong style={{ color: "#f5f7fa" }}>contact@aegiswing.com</strong> with the subject line{" "}
                <strong style={{ color: "#f5f7fa" }}>Careers - [Role]</strong>, along with your resume, GitHub, write-ups, or projects you&apos;re proud of.
              </p>
            </div>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <MagneticWrap>
                <a
                  href={LINKEDIN_JOBS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-3d-lime"
                >
                  <span>View Openings on LinkedIn</span>
                  <span className="arrow-nudge-icon">↗</span>
                </a>
              </MagneticWrap>
              <a
                href="mailto:contact@aegiswing.com?subject=Careers%20-%20Application"
                className="btn-3d-cobalt"
              >
                Email contact@aegiswing.com →
              </a>
              <Link href="/about" className="btn-3d-glass">
                Learn about Aegis
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <SiteFooter />
    </main>
  );
}
