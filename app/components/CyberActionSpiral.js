"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const SPIRAL_ACTIONS = [
  {
    id: "book",
    num: "01",
    label: "Book an Assessment",
    tag: "SCOPING PORTAL",
    angle: -65,
    radius: 138,
    href: "/request-assessment?service=web_vapt",
    cta: "Open Scoping Form →",
    summary: "Configure web, mobile, API, or cloud scope in under two minutes.",
  },
  {
    id: "query",
    num: "02",
    label: "Quick Query",
    tag: "DIRECT DESK",
    angle: -5,
    radius: 158,
    href: "#contact",
    cta: "Jump to Inquiry Form →",
    summary: "Send a question or NDA request directly to contact@aegiswing.com.",
  },
  {
    id: "web_api",
    num: "03",
    label: "Web & API VAPT",
    tag: "OFFENSIVE TESTING",
    angle: 55,
    radius: 172,
    href: "/services/web-vapt",
    cta: "Explore Web & API VAPT →",
    summary: "Hybrid VA (Kali Linux, Burp Suite) + manual PT for auth, BOLA, and logic flaws.",
  },
  {
    id: "cloud_mobile",
    num: "04",
    label: "Cloud & Mobile",
    tag: "INFRA & APPS",
    angle: 118,
    radius: 184,
    href: "/services/cloud-security",
    cta: "Explore Cloud & Mobile →",
    summary: "CIS-informed AWS, Azure, GCP hardening & Android/iOS app testing.",
  },
  {
    id: "standards",
    num: "05",
    label: "Standards",
    tag: "GOVERNANCE",
    angle: 182,
    radius: 164,
    href: "/standards",
    cta: "View Standards Directory →",
    summary: "OWASP WSTG, ASVS, MASVS, NIST SP 800-115, CIS, CWE & CVSS.",
  },
  {
    id: "deck",
    num: "06",
    label: "Corporate Deck",
    tag: "OVERVIEW PDF",
    angle: 240,
    radius: 146,
    href: "/aegis-wing-security-solutions-corporate-deck.pdf",
    download: true,
    cta: "Download Deck PDF ↓",
    summary: "Executive overview PDF of Aegis Wing's capabilities and ideology.",
  },
];

const CENTER = 240;

export default function CyberActionSpiral({ compact = false }) {
  const [activeId, setActiveId] = useState(SPIRAL_ACTIONS[0].id);
  const [paused, setPaused] = useState(false);
  const [magnet, setMagnet] = useState({ id: null, x: 0, y: 0, radius: "" });
  const nodeRefs = useRef({});

  const active = SPIRAL_ACTIONS.find((a) => a.id === activeId) || SPIRAL_ACTIONS[0];

  const getCoords = (angleDeg, radius) => {
    const rad = (angleDeg * Math.PI) / 180;
    return {
      x: Number((CENTER + Math.cos(rad) * radius).toFixed(2)),
      y: Number((CENTER + Math.sin(rad) * radius).toFixed(2)),
    };
  };

  const spiralPath = (() => {
    const pts = [];
    for (let i = 0; i <= 140; i++) {
      const t = (i / 140) * Math.PI * 5.2;
      const r = 34 + (i / 140) * 184;
      const x = CENTER + Math.cos(t) * r;
      const y = CENTER + Math.sin(t) * r;
      pts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(" ");
  })();

  const activeCoords = getCoords(active.angle, active.radius);

  const handleContactScroll = (e) => {
    const el = document.getElementById("contact");
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", "#contact");
    }
  };

  // Magnetic cursor follow on visual child (outer <Link> hitbox stays anchored so clicks NEVER drop)
  const handleStageMouseMove = (e) => {
    let closestId = null;
    let minDist = Infinity;
    let pullX = 0;
    let pullY = 0;
    let blobRadius = "";

    for (const item of SPIRAL_ACTIONS) {
      const el = nodeRefs.current[item.id];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);

      if (dist < minDist) {
        minDist = dist;
        closestId = item.id;
        if (dist < 150) {
          const s = 1 - dist / 150;
          const nx = dx / Math.max(1, dist);
          const ny = dy / Math.max(1, dist);
          pullX = Math.max(-16, Math.min(16, dx * s * 0.34));
          pullY = Math.max(-14, Math.min(14, dy * s * 0.34));

          const bulge = (dot) => Math.round(34 + dot * s * 34);
          const tl = bulge((-nx - ny) * 0.7);
          const tr = bulge((nx - ny) * 0.7);
          const br = bulge((nx + ny) * 0.7);
          const bl = bulge((-nx + ny) * 0.7);
          const vtl = bulge((-nx * 0.4 - ny) * 0.75);
          const vtr = bulge((nx * 0.4 - ny) * 0.75);
          const vbr = bulge((nx * 0.4 + ny) * 0.75);
          const vbl = bulge((-nx * 0.4 + ny) * 0.75);
          blobRadius = `${tl}% ${tr}% ${br}% ${bl}% / ${vtl}% ${vtr}% ${vbr}% ${vbl}%`;
        }
      }
    }

    if (closestId && minDist < 150) {
      if (closestId !== activeId) setActiveId(closestId);
      setMagnet({ id: closestId, x: pullX, y: pullY, radius: blobRadius });
    } else {
      setMagnet({ id: null, x: 0, y: 0, radius: "" });
    }
  };

  const renderNodeLink = (item, style, isSelected) => {
    const commonProps = {
      ref: (el) => {
        nodeRefs.current[item.id] = el;
      },
      className: `spiral-node ${isSelected ? "active" : ""}`,
      style,
      onMouseEnter: () => setActiveId(item.id),
      onFocus: () => {
        setPaused(true);
        setActiveId(item.id);
      },
      onBlur: () => setPaused(false),
      title: `Open ${item.label}`,
    };

    const isMag = magnet.id === item.id;
    const inner = (
      <span className="spiral-node-inner">
        <span
          className="spiral-node-visual"
          style={{
            transform: isMag
              ? `translate3d(${magnet.x.toFixed(1)}px, ${magnet.y.toFixed(1)}px, 0) scale(1.04)`
              : "translate3d(0px, 0px, 0)",
            borderRadius: isMag && magnet.radius ? magnet.radius : "999px",
            animation: "none",
          }}
        >
          <span className="spiral-node-num">{item.num}</span>
          <span className="spiral-node-label">{item.label}</span>
        </span>
      </span>
    );

    if (item.download) {
      return (
        <a key={item.id} href={item.href} download {...commonProps}>
          {inner}
        </a>
      );
    }

    if (item.href === "#contact") {
      return (
        <a key={item.id} href="#contact" onClick={handleContactScroll} {...commonProps}>
          {inner}
        </a>
      );
    }

    return (
      <Link key={item.id} href={item.href} {...commonProps}>
        {inner}
      </Link>
    );
  };

  return (
    <div className={compact ? "hero-spiral-wrap" : "spiral-section"}>
      <div
        className={`spiral-stage ${compact ? "spiral-stage-compact" : ""}`}
        onMouseEnter={() => setPaused(true)}
        onMouseMove={handleStageMouseMove}
        onMouseLeave={() => {
          setPaused(false);
          setMagnet({ id: null, x: 0, y: 0 });
        }}
      >
        <div className={`spiral-orbit-wrapper ${paused ? "paused" : ""}`}>
          <svg viewBox="0 0 480 480" className="spiral-svg" aria-hidden="true">
            <defs>
              <linearGradient id="aegisSpiralGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.18" />
              </linearGradient>
              <radialGradient id="aegisCoreHalo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#2563eb" stopOpacity="0.24" />
                <stop offset="65%" stopColor="#2563eb" stopOpacity="0.05" />
                <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
              </radialGradient>
            </defs>

            <circle cx={CENTER} cy={CENTER} r="205" fill="url(#aegisCoreHalo)" />
            <circle cx={CENTER} cy={CENTER} r="84" className="spiral-ring" />
            <circle cx={CENTER} cy={CENTER} r="142" className="spiral-ring spiral-ring-dashed" />
            <circle cx={CENTER} cy={CENTER} r="196" className="spiral-ring" />
            <path d={spiralPath} className="spiral-curve" stroke="url(#aegisSpiralGrad)" />
            <line
              x1={CENTER}
              y1={CENTER}
              x2={activeCoords.x}
              y2={activeCoords.y}
              className="spiral-tether"
            />
            <circle cx={activeCoords.x} cy={activeCoords.y} r="5" fill="#60a5fa" />
          </svg>

          {SPIRAL_ACTIONS.map((item) => {
            const { x, y } = getCoords(item.angle, item.radius);
            const isSelected = item.id === activeId;
            return renderNodeLink(
              item,
              {
                left: `${((x / 480) * 100).toFixed(2)}%`,
                top: `${((y / 480) * 100).toFixed(2)}%`,
                padding: "16px",
              },
              isSelected
            );
          })}
        </div>

        <div className="spiral-core" aria-hidden="true">
          <img src="/aegis-mark.png" alt="" className="spiral-core-mark" />
        </div>
      </div>

      {/* Compact Action Bar directly beneath the spiral */}
      <div className="spiral-mini-bar">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", flexWrap: "wrap" }}
          >
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", color: "#60a5fa", marginBottom: "2px" }}>
                {active.num} · {active.tag}
              </div>
              <div style={{ fontSize: "13px", color: "#cbd5e1", lineHeight: 1.4 }}>
                {active.summary}
              </div>
            </div>
            {active.download ? (
              <a href={active.href} download className="spiral-mini-cta">
                {active.cta}
              </a>
            ) : active.href === "#contact" ? (
              <a href="#contact" onClick={handleContactScroll} className="spiral-mini-cta">
                {active.cta}
              </a>
            ) : (
              <Link href={active.href} className="spiral-mini-cta">
                {active.cta}
              </Link>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
