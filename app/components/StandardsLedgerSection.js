"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const FILTER_TABS = [
  { id: "ALL", label: "All References" },
  { id: "OFFENSIVE", label: "Offensive Testing" },
  { id: "DEVELOPMENT", label: "Secure Development" },
  { id: "CLOUD", label: "Cloud & Governance" },
];

function matchesFilter(fw, filter) {
  if (filter === "ALL") return true;
  const cat = (fw.category || "").toLowerCase();
  const id = (fw.id || "").toLowerCase();
  const services = (fw.applicableServices || []).join(" ").toLowerCase();

  if (filter === "OFFENSIVE") {
    return cat.includes("offensive") || id.includes("wstg") || id.includes("mastg") || id.includes("cvss");
  }
  if (filter === "DEVELOPMENT") {
    return (
      cat.includes("development") ||
      id.includes("asvs") ||
      id.includes("ssdf") ||
      id.includes("samm") ||
      id.includes("wcag") ||
      id.includes("cwe")
    );
  }
  if (filter === "CLOUD") {
    return (
      cat.includes("infrastructure") ||
      services.includes("cloud") ||
      services.includes("governance") ||
      id.includes("cis") ||
      id.includes("csa") ||
      id.includes("800-115") ||
      id.includes("samm")
    );
  }
  return true;
}

export default function StandardsLedgerSection({ frameworks }) {
  const [filter, setFilter] = useState("ALL");
  const filtered = useMemo(
    () => (frameworks || []).filter((fw) => matchesFilter(fw, filter)),
    [frameworks, filter]
  );

  const [selectedId, setSelectedId] = useState(filtered[0]?.id || "");

  // Always derive a valid active framework synchronously (no stale state on filter change)
  const activeFw =
    filtered.find((fw) => fw.id === selectedId) || filtered[0] || null;

  const handleFilterChange = (nextFilter) => {
    setFilter(nextFilter);
    const nextList = (frameworks || []).filter((fw) => matchesFilter(fw, nextFilter));
    if (nextList.length > 0 && !nextList.some((fw) => fw.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  return (
    <section className="std-ribbon-section" id="standards-matrix" aria-labelledby="standards-heading">
      <div className="std-ribbon-head">
        <div>
          <span className="practice-explorer-eyebrow">Methodology References</span>
          <h2 className="practice-explorer-title" id="standards-heading">
            Standards &amp; Frameworks
          </h2>
        </div>

        {/* Clean Category Tabs (No Venom Goo Interference) */}
        <div className="std-category-tabs" role="tablist" aria-label="Filter security standards">
          {FILTER_TABS.map((tab) => {
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`std-cat-btn ${isActive ? "active" : ""}`}
                onClick={() => handleFilterChange(tab.id)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact Horizontal Interactive Selector Ribbon */}
      <div className="std-chip-ribbon" role="listbox" aria-label="Select a framework to inspect">
        {filtered.map((fw, idx) => {
          const isSelected = activeFw && fw.id === activeFw.id;
          return (
            <button
              key={fw.id}
              type="button"
              role="option"
              aria-selected={isSelected}
              className={`std-chip ${isSelected ? "active" : ""}`}
              onClick={() => setSelectedId(fw.id)}
            >
              <span className="std-chip-num">{String(idx + 1).padStart(2, "0")}</span>
              <span className="std-chip-label">{fw.abbreviation}</span>
            </button>
          );
        })}
      </div>

      {/* Open Horizontal Specification Stage (Borderless, Compact, Zero Boxes) */}
      {activeFw && (
        <div className="std-open-stage" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${filter}-${activeFw.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="std-stage-grid"
            >
              <div className="std-stage-watermark" aria-hidden="true">
                {activeFw.abbreviation}
              </div>

              {/* Left Column: Identity + Links */}
              <div className="std-stage-left">
                <div className="std-stage-meta">
                  <span className="std-stage-abbr">{activeFw.abbreviation}</span>
                  <span className="std-stage-ver">{activeFw.versionNote}</span>
                </div>
                <h3 className="std-stage-title">{activeFw.name}</h3>
                <div className="std-stage-actions">
                  <a
                    href={activeFw.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-3d-cobalt"
                    style={{ padding: "8px 18px", fontSize: "12.5px" }}
                  >
                    <span>Official specification</span>
                    <span className="arrow-nudge-icon">↗</span>
                  </a>
                  <Link href="/standards" className="arc-dome-link">
                    Complete directory →
                  </Link>
                </div>
              </div>

              {/* Right Column: Technical Purpose + Applicable Services */}
              <div className="std-stage-right">
                <p className="std-stage-purpose">{activeFw.purpose}</p>
                {activeFw.description && (
                  <p className="std-stage-desc">{activeFw.description}</p>
                )}
                {activeFw.applicableServices?.length > 0 && (
                  <div className="std-stage-services">
                    <span className="std-stage-srv-label">Applied in:</span>
                    {activeFw.applicableServices.slice(0, 4).map((srv) => (
                      <span key={srv} className="std-stage-srv-tag">
                        {srv}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </section>
  );
}
