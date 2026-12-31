"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { IconGlobe, IconCode, IconSmartphone, IconCloud } from "./Icons";

const CAPABILITIES = [
  {
    num: "01",
    side: "left",
    icon: IconGlobe,
    title: "Web Application Engineering",
    tag: "Full-Stack Architecture",
    desc: "Cleanly architected, code-reviewed SaaS platforms and enterprise web apps - no brittle vibe-coded templates - built with OWASP ASVS controls and long-term maintainability.",
  },
  {
    num: "02",
    side: "right",
    icon: IconCode,
    title: "Corporate Web Platforms",
    tag: "Hardened Web Presence",
    desc: "Fast, accessible, hardened websites built for enterprise credibility, search visibility, and strict HTTP security posture.",
  },
  {
    num: "03",
    side: "left",
    icon: IconSmartphone,
    title: "Mobile Application Development",
    tag: "iOS & Android",
    desc: "iOS and Android applications integrating secure storage, strong authentication flows, and hardened API communication.",
  },
  {
    num: "04",
    side: "right",
    icon: IconCloud,
    title: "Secure Source Code Review",
    tag: "Pre-Release Assurance",
    desc: "Manual line-by-line review of critical repositories to eliminate injection, broken access control, and secrets exposure before release.",
  },
];

function EngineeringScrollRow({ leftItem, rightItem }) {
  const rowRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 24,
    mass: 0.68,
  });

  // Stay off-stage until the user actually reaches the row (0.18), then glide in clearly to 0.46
  const leftX = useTransform(smooth, [0.16, 0.45, 0.65, 0.9], [-96, 0, 0, -64]);
  const leftOpacity = useTransform(smooth, [0.16, 0.42, 0.67, 0.9], [0, 1, 1, 0]);

  const rightX = useTransform(smooth, [0.16, 0.45, 0.65, 0.9], [96, 0, 0, 64]);
  const rightOpacity = useTransform(smooth, [0.16, 0.42, 0.67, 0.9], [0, 1, 1, 0]);

  const LeftIcon = leftItem.icon;
  const RightIcon = rightItem.icon;

  return (
    <div ref={rowRef} className="eng-split-row">
      <motion.article
        style={{ x: leftX, opacity: leftOpacity }}
        className="eng-split-item eng-split-left"
      >
        <div className="eng-item-top">
          <span className="eng-item-num">{leftItem.num}</span>
          <span className="eng-item-tag">{leftItem.tag}</span>
          <span className="eng-item-icon" aria-hidden="true">
            <LeftIcon size={18} />
          </span>
        </div>
        <h3 className="eng-item-title">{leftItem.title}</h3>
        <p className="eng-item-desc">{leftItem.desc}</p>
      </motion.article>

      <motion.article
        style={{ x: rightX, opacity: rightOpacity }}
        className="eng-split-item eng-split-right"
      >
        <div className="eng-item-top">
          <span className="eng-item-num">{rightItem.num}</span>
          <span className="eng-item-tag">{rightItem.tag}</span>
          <span className="eng-item-icon" aria-hidden="true">
            <RightIcon size={18} />
          </span>
        </div>
        <h3 className="eng-item-title">{rightItem.title}</h3>
        <p className="eng-item-desc">{rightItem.desc}</p>
      </motion.article>
    </div>
  );
}

export default function EngineeringShowcaseSection() {
  const headerRef = useRef(null);
  const { scrollYProgress: headProgress } = useScroll({
    target: headerRef,
    offset: ["start end", "end start"],
  });
  const headSmooth = useSpring(headProgress, { stiffness: 78, damping: 24, mass: 0.68 });
  const headOpacity = useTransform(headSmooth, [0.14, 0.38, 0.7, 0.92], [0, 1, 1, 0]);
  const headY = useTransform(headSmooth, [0.14, 0.38, 0.7, 0.92], [32, 0, 0, -24]);

  return (
    <section className="eng-showcase-section" id="capabilities" aria-labelledby="engineering-heading">
      <div className="eng-showcase-inner">
        <motion.div
          ref={headerRef}
          style={{ opacity: headOpacity, y: headY }}
          className="eng-showcase-header"
        >
          <div>
            <span className="practice-explorer-eyebrow">Engineering &amp; Development</span>
            <h2 className="practice-explorer-title" id="engineering-heading">
              Architected properly - never vibe-coded
            </h2>
          </div>
          <p className="eng-showcase-sub">
            Clean, peer-reviewed software engineered from the ground up with security controls embedded at every layer.
          </p>
        </motion.div>

        <div className="eng-rows-stack">
          <EngineeringScrollRow leftItem={CAPABILITIES[0]} rightItem={CAPABILITIES[1]} />
          <EngineeringScrollRow leftItem={CAPABILITIES[2]} rightItem={CAPABILITIES[3]} />
        </div>
      </div>
    </section>
  );
}
