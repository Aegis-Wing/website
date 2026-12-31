"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

// 5 evenly spaced angles along the semi-circle rim (left -> apex -> right)
const ARC_ANGLES = [-164, -127, -90, -53, -16];

export default function PracticeArcSelector({ domains }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const selected = domains[activeIndex] || domains[0];

  // Percentage coordinates on the semi-circle dome perimeter (center at 50% X, 100% Y; radius 50% X, 100% Y)
  const getRimPosition = (deg) => {
    const rad = (deg * Math.PI) / 180;
    const leftPct = 50 + Math.cos(rad) * 49.5;
    const topPct = 100 + Math.sin(rad) * 98;
    return {
      left: `${leftPct.toFixed(2)}%`,
      top: `${topPct.toFixed(2)}%`,
    };
  };

  return (
    <section className="arc-section" id="vapt" aria-labelledby="practice-heading">
      <div className="arc-section-header">
        <div>
          <span className="practice-explorer-eyebrow">Offensive Security Practice</span>
          <h2 className="practice-explorer-title" id="practice-heading">
            Assessment scope by target estate
          </h2>
        </div>
        <p style={{ margin: 0, fontSize: "14px", color: "#8f99aa", maxWidth: "400px", lineHeight: 1.55 }}>
          Select any discipline along the semi-circle to inspect its scope, standards, and deliverables directly inside.
        </p>
      </div>

      {/* Mobile Pill Fallback */}
      <div className="arc-mobile-tabs" role="tablist" aria-label="Security testing disciplines">
        {domains.map((domain, idx) => (
          <button
            key={domain.id}
            type="button"
            role="tab"
            aria-selected={idx === activeIndex}
            className={`arc-mobile-tab ${idx === activeIndex ? "active" : ""}`}
            onClick={() => setActiveIndex(idx)}
          >
            <span>{domain.num}</span>
            <span>{domain.shortTitle}</span>
          </button>
        ))}
      </div>

      {/* True Self-Contained Semi-Circle Dome with ALL Information Inside */}
      <div className="arc-true-dome">
        {/* 5 Interactive Options Along the Semi-Circle Rim */}
        <div className="arc-rim-nodes" role="tablist" aria-label="Security testing disciplines">
          {domains.map((domain, idx) => {
            const pos = getRimPosition(ARC_ANGLES[idx]);
            const isActive = idx === activeIndex;
            return (
              <button
                key={domain.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`arc-node-btn ${isActive ? "active" : ""}`}
                style={pos}
                onClick={() => setActiveIndex(idx)}
              >
                <span className="arc-node-num">{domain.num}</span>
                <span className="arc-node-label">{domain.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* All Discipline Details Strictly Contained Inside the Semi-Circle */}
        <div className="arc-dome-interior" role="tabpanel">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="arc-dome-stage"
            >
              <div className="arc-dome-head">
                <span className="arc-content-eyebrow">{selected.eyebrow}</span>
                <h3 className="arc-dome-title">{selected.title}</h3>
                <p className="arc-dome-summary">{selected.summary}</p>
              </div>

              <div className="arc-dome-meta">
                <div className="arc-meta-cell">
                  <span className="arc-meta-kicker">
                    <span className="arc-meta-dot" aria-hidden="true" />
                    Reference Frameworks
                  </span>
                  <span className="arc-dome-meta-val">{selected.standards}</span>
                </div>
                <div className="arc-meta-cell">
                  <span className="arc-meta-kicker">
                    <span className="arc-meta-dot" aria-hidden="true" />
                    Primary Threat Focus
                  </span>
                  <span className="arc-dome-meta-val">{selected.vectors}</span>
                </div>
                <div className="arc-meta-cell">
                  <span className="arc-meta-kicker">
                    <span className="arc-meta-dot" aria-hidden="true" />
                    Authorization &amp; Access
                  </span>
                  <span className="arc-dome-meta-val">{selected.accessModel}</span>
                </div>
                <div className="arc-meta-cell">
                  <span className="arc-meta-kicker">
                    <span className="arc-meta-dot" aria-hidden="true" />
                    Duration &amp; Deliverables
                  </span>
                  <span className="arc-dome-meta-val">
                    {selected.duration} · {selected.deliverables}
                  </span>
                </div>
              </div>

              <div className="arc-dome-footer">
                <div className="arc-dome-status">
                  <span className="arc-dome-counter">
                    {selected.num} / 0{domains.length}
                  </span>
                  <span className="arc-dome-divider" aria-hidden="true" />
                  <span className="arc-dome-mode">Hybrid VA/PT · Signed RoE</span>
                </div>

                <div className="arc-dome-actions">
                  <Link href={selected.route} className="arc-dome-link">
                    Service details →
                  </Link>
                  <Link
                    href={`/request-assessment?service=${selected.serviceCode}`}
                    className="btn-3d-cobalt"
                    style={{ padding: "10px 22px", fontSize: "13px" }}
                  >
                    <span>Scope {selected.shortTitle}</span>
                    <span className="arrow-nudge-icon">→</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
