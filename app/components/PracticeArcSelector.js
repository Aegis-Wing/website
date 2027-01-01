"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";

// 5 evenly spaced angles along the semi-circle rim (left -> apex -> right)
const ARC_ANGLES = [-164, -127, -90, -53, -16];

function ArcMagneticNode({ domain, isActive, style, onSelect }) {
  const anchorRef = useRef(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.4 });
  const springY = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.4 });

  const handleMouseMove = (e) => {
    const el = anchorRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(Math.max(-10, Math.min(10, dx * 0.28)));
    rawY.set(Math.max(-8, Math.min(8, dy * 0.34)));
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <button
      ref={anchorRef}
      type="button"
      role="tab"
      aria-selected={isActive}
      className={`arc-node-anchor ${isActive ? "active" : ""}`}
      style={style}
      onClick={onSelect}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.span
        className={`arc-node-pill ${isActive ? "active" : ""}`}
        style={{ x: springX, y: springY }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: "spring", stiffness: 360, damping: 24 }}
      >
        <span className="arc-node-num">{domain.num}</span>
        <span className="arc-node-label">{domain.shortTitle}</span>
        <span className="arc-node-dot" aria-hidden="true" />
      </motion.span>
    </button>
  );
}

export default function PracticeArcSelector({ domains }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const selected = domains[activeIndex] || domains[0];
  // Angle relative to vertical apex (-90deg -> 0deg rotation)
  const dialRotation = ARC_ANGLES[activeIndex] + 90;

  const selectIndex = (nextIdx) => {
    if (nextIdx === activeIndex) return;
    setDirection(nextIdx > activeIndex ? 1 : -1);
    setActiveIndex(nextIdx);
  };

  // Gentle auto-rotation along the semi-circle; pauses immediately when user hovers or focuses
  useEffect(() => {
    if (isPaused || domains.length <= 1) return;
    const timer = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % domains.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused, domains.length]);

  // Exact mathematical semi-circle perimeter (center at 50% X, 100% Y; radius 50% X, 100% Y)
  const getRimPosition = (deg) => {
    const rad = (deg * Math.PI) / 180;
    const leftPct = 50 + Math.cos(rad) * 50;
    const topPct = 100 + Math.sin(rad) * 100;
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
          Select any discipline along the rotary semi-circle to inspect its scope, standards, and deliverables directly inside.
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
            onClick={() => selectIndex(idx)}
          >
            <span>{domain.num}</span>
            <span>{domain.shortTitle}</span>
          </button>
        ))}
      </div>

      {/* True Self-Contained Semi-Circle Dome with Smooth Rotational Dial */}
      <div
        className="arc-true-dome"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={() => setIsPaused(false)}
      >
        {/* Centric Semi-Circle Radar Rings & Dead-Center Rotating Beam */}
        <div className="arc-rotary-layer" aria-hidden="true">
          <svg
            className="arc-rotary-svg"
            viewBox="0 0 940 470"
            preserveAspectRatio="xMidYMax meet"
          >
            <defs>
              <radialGradient id="arcPivotGlow" cx="50%" cy="100%" r="50%">
                <stop offset="0%" stopColor="rgba(59, 130, 246, 0.3)" />
                <stop offset="100%" stopColor="rgba(59, 130, 246, 0)" />
              </radialGradient>
            </defs>

            {/* Concentric Semi-Circle Radar Rings Centered Exactly at (470, 470) */}
            <circle cx="470" cy="470" r="468" fill="none" stroke="rgba(59, 130, 246, 0.22)" strokeWidth="1" />
            <circle cx="470" cy="470" r="392" fill="none" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" strokeDasharray="3 7" />
            <circle cx="470" cy="470" r="306" fill="none" stroke="rgba(255, 255, 255, 0.04)" strokeWidth="1" />
            <circle cx="470" cy="470" r="210" fill="none" stroke="rgba(255, 255, 255, 0.035)" strokeWidth="1" strokeDasharray="2 8" />

            {/* Exact Bottom-Center Pivot Glow & Anchor Dot */}
            <circle cx="470" cy="470" r="84" fill="url(#arcPivotGlow)" />
            <circle cx="470" cy="470" r="4" fill="rgba(147, 197, 253, 0.7)" />

            {/* 5 Radial Tick Marks Aligned to the 5 Options */}
            {ARC_ANGLES.map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const x1 = (470 + Math.cos(rad) * 448).toFixed(1);
              const y1 = (470 + Math.sin(rad) * 448).toFixed(1);
              const x2 = (470 + Math.cos(rad) * 468).toFixed(1);
              const y2 = (470 + Math.sin(rad) * 468).toFixed(1);
              return (
                <line
                  key={deg}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="rgba(147, 197, 253, 0.38)"
                  strokeWidth="1.5"
                />
              );
            })}
          </svg>

          {/* True Zero-Size Pivot Anchored at Exact Bottom-Center (50%, 100%) */}
          <motion.div
            className="arc-rotary-pivot"
            animate={{ rotate: dialRotation }}
            transition={{ type: "spring", stiffness: 64, damping: 18, mass: 0.9 }}
          >
            <div className="arc-radar-wedge" />
            <div className="arc-radar-needle" />
            <div className="arc-radar-tip" />
          </motion.div>
        </div>

        {/* 5 Attractive Magnetic Options Along the Semi-Circle Rim */}
        <div className="arc-rim-nodes" role="tablist" aria-label="Security testing disciplines">
          {domains.map((domain, idx) => (
            <ArcMagneticNode
              key={domain.id}
              domain={domain}
              isActive={idx === activeIndex}
              style={getRimPosition(ARC_ANGLES[idx])}
              onSelect={() => selectIndex(idx)}
            />
          ))}
        </div>

        {/* All Discipline Details Strictly Contained Inside the Semi-Circle */}
        <div className="arc-dome-interior" role="tabpanel">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={selected.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 30, rotate: direction * 1.4 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              exit={{ opacity: 0, x: direction * -30, rotate: direction * -1.4 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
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
