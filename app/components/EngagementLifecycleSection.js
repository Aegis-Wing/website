"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

export default function EngagementLifecycleSection({ steps }) {
  const sectionRef = useRef(null);
  const lastScrollY = useRef(0);
  const [scrollDir, setScrollDir] = useState("down");
  // Trigger only once the section is clearly in the user's sightline (not at the bottom edge)
  const isInView = useInView(sectionRef, {
    amount: 0.4,
    margin: "-80px 0px -80px 0px",
    once: false,
  });

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastScrollY.current) < 2) return;
      setScrollDir(y > lastScrollY.current ? "down" : "up");
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // When entering/visible -> centered at x: 0, opacity: 1
  // When hidden & user scrolled up -> slid out to the right (+110px)
  // When hidden & user scrolled down (approaching from top) -> waiting on the left (-110px)
  const hiddenX = scrollDir === "up" ? 110 : -110;

  return (
    <section ref={sectionRef} className="lifecycle-scroll-section" aria-labelledby="lifecycle-heading">
      <div className="lifecycle-inner">
        <motion.div
          initial={{ opacity: 0, x: -110 }}
          animate={{
            opacity: isInView ? 1 : 0,
            x: isInView ? 0 : hiddenX,
          }}
          transition={{ duration: 0.93, ease: [0.22, 1, 0.36, 1] }}
          className="lifecycle-header"
        >
          <span className="practice-explorer-eyebrow">Engagement Lifecycle</span>
          <h2 className="practice-explorer-title" id="lifecycle-heading">
            How every assessment is executed
          </h2>
        </motion.div>

        <div className="deck-process-grid" style={{ marginTop: 0 }}>
          {steps.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: -110 }}
              animate={{
                opacity: isInView ? 1 : 0,
                x: isInView ? 0 : hiddenX,
              }}
              transition={{
                duration: 0.87,
                delay: isInView ? idx * 0.12 : (steps.length - 1 - idx) * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="lifecycle-phase-item"
            >
              <div className="lifecycle-phase-num">PHASE {step.num}</div>
              <h3 className="lifecycle-phase-title">{step.title}</h3>
              <p className="lifecycle-phase-desc">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
