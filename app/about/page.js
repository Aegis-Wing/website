"use client";

import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { HeadlineReveal, Reveal, MagneticWrap } from "../components/Reveal";
import { IconShield, IconTarget, IconUsers } from "../components/Icons";

const PILLARS = [
  {
    icon: IconTarget,
    title: "Hybrid precision, never shortcuts",
    desc: "For VAPT, we pair industry tooling (Kali Linux, Burp Suite) for thorough vulnerability assessment with hands-on manual penetration testing. For development, we write clean, architected code - never brittle vibe-coded output.",
  },
  {
    icon: IconShield,
    title: "Cost-effective by design",
    desc: "Serious offensive security and resilient software engineering should not be reserved only for Fortune 500 budgets. We structure focused engagements that deliver clear value without bloated overhead.",
  },
  {
    icon: IconUsers,
    title: "Team-driven, not ticket-driven",
    desc: "We operate as a close-knit team of young, driven security specialists and engineers. You collaborate directly with the people assessing or building your systems, from scoping through verification.",
  },
];

const LIFECYCLE = [
  {
    num: "01",
    title: "Scope & Authorization",
    desc: "Define in-scope assets, testing windows, emergency contacts, and signed Rules of Engagement prior to any active assessment.",
  },
  {
    num: "02",
    title: "Hybrid VA/PT Execution",
    desc: "A hybrid approach combining industry tools (Kali Linux, Burp Suite) for VA with dedicated manual effort for PT to validate real exploit paths.",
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

export default function AboutPage() {
  return (
    <main className="page-shell">
      <SiteHeader />

      {/* Hero */}
      <section style={{ position: "relative", maxWidth: "1120px", margin: "0 auto", padding: "148px 24px 72px", overflow: "hidden" }}>
        <div className="hero-aurora" aria-hidden="true" />
        <div style={{ position: "relative", zIndex: 1 }}>
          <span className="practice-explorer-eyebrow">Learn About Aegis Wing</span>
          <HeadlineReveal
            text="Young minds. Future-tech infused. Uncompromising on quality."
            style={{
              fontSize: "clamp(34px, 4.6vw, 56px)",
              fontWeight: 600,
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
              color: "#f5f7fa",
              maxWidth: "24ch",
              margin: "0 0 22px",
            }}
          />
          <p style={{ fontSize: "17px", lineHeight: 1.7, color: "#9aa3b2", maxWidth: "62ch", margin: 0 }}>
            Aegis Wing is a team-driven offensive security and software engineering company built for the digital era. We combine sharp modern engineering with disciplined manual security testing.
          </p>
        </div>
      </section>

      {/* Our Belief */}
      <section style={{ maxWidth: "1120px", margin: "0 auto 72px", padding: "0 24px" }}>
        <Reveal>
          <div
            style={{
              background: "#0a0c10",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              borderLeft: "2px solid #3b82f6",
              padding: "36px 40px",
            }}
          >
            <span className="practice-explorer-eyebrow">Our Belief</span>
            <h2 style={{ fontSize: "clamp(24px, 3vw, 34px)", fontWeight: 500, letterSpacing: "-0.025em", color: "#f5f7fa", margin: "0 0 16px", lineHeight: 1.2 }}>
              No one should be defenseless in a digital era.
            </h2>
            <p style={{ fontSize: "16px", lineHeight: 1.75, color: "#cbd5e1", margin: 0, maxWidth: "74ch" }}>
              Every growing business, startup, and organization now operates on a real digital footprint - and every footprint deserves to be recognized, built properly, and defended. Our mission is to make rigorous offensive security and dependable engineering genuinely accessible, cost-efficient, and uncompromising in quality.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Three Pillars */}
      <section style={{ maxWidth: "1120px", margin: "0 auto 88px", padding: "0 24px" }}>
        <Reveal>
          <div style={{ borderBottom: "1px solid rgba(255,255,255,0.12)", paddingBottom: "18px", marginBottom: "28px" }}>
            <span className="practice-explorer-eyebrow">How We Operate</span>
            <h2 className="practice-explorer-title">Built on principles, not buzzwords</h2>
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
          {PILLARS.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={0.12 + i * 0.08}>
                <article className="about-pillar-card" style={{ height: "100%" }}>
                  <div style={{ color: "#60a5fa", marginBottom: "16px" }}>
                    <Icon size={22} />
                  </div>
                  <h3 style={{ fontSize: "19px", fontWeight: 600, color: "#f5f7fa", margin: "0 0 10px" }}>
                    {pillar.title}
                  </h3>
                  <p style={{ fontSize: "14px", color: "#9aa3b2", lineHeight: 1.65, margin: 0 }}>
                    {pillar.desc}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* How We Work */}
      <section style={{ maxWidth: "1120px", margin: "0 auto 88px", padding: "0 24px" }}>
        <Reveal>
          <div style={{ borderBottom: "1px solid rgba(255,255,255,0.12)", paddingBottom: "18px", marginBottom: "28px" }}>
            <span className="practice-explorer-eyebrow">Execution Discipline</span>
            <h2 className="practice-explorer-title">How every engagement runs</h2>
          </div>
        </Reveal>

        <div className="deck-process-grid" style={{ marginTop: 0 }}>
          {LIFECYCLE.map((step, i) => (
            <Reveal key={step.num} delay={0.12 + i * 0.07}>
              <div style={{ borderTop: "2px solid rgba(59, 130, 246, 0.45)", paddingTop: "20px" }}>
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
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ maxWidth: "1120px", margin: "0 auto 96px", padding: "0 24px" }}>
        <Reveal>
          <div style={{ background: "#0a0c10", border: "1px solid rgba(255,255,255,0.12)", padding: "40px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "24px", flexWrap: "wrap" }}>
            <div>
              <h2 style={{ fontSize: "clamp(24px, 3vw, 32px)", fontWeight: 600, color: "#f5f7fa", margin: "0 0 8px" }}>
                Ready to work with our team?
              </h2>
              <p style={{ fontSize: "15px", color: "#9aa3b2", margin: 0 }}>
                Scope an assessment, start a secure build, or explore joining Aegis Wing.
              </p>
            </div>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <MagneticWrap>
                <Link href="/request-assessment" className="btn-3d-lime">
                  <span>Request an Assessment</span>
                  <span className="arrow-nudge-icon">→</span>
                </Link>
              </MagneticWrap>
              <Link href="/careers" className="btn-3d-glass">
                Explore Careers
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <SiteFooter />
    </main>
  );
}
