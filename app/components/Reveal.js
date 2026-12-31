"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Word-by-word blur + fade-up headline reveal (60ms stagger).
 */
export function HeadlineReveal({ text, className = "", style = {} }) {
  const words = text.split(" ");
  return (
    <h1 className={className} style={style}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.45,
            delay: 0.08 + idx * 0.06,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{ display: "inline-block", marginRight: idx === words.length - 1 ? 0 : "0.26em" }}
        >
          {word}
        </motion.span>
      ))}
    </h1>
  );
}

/**
 * Scroll-triggered calm section fade-up (runs once).
 */
export function Reveal({ children, delay = 0.12, className = "", style = {} }) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.52, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Subtle magnetic cursor pull wrapper for primary CTA buttons.
 */
export function MagneticWrap({ children, strength = 0.18 }) {
  return (
    <motion.div
      style={{ display: "inline-block" }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={(e) => {
        const el = e.currentTarget;
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * strength;
        const y = (e.clientY - rect.top - rect.height / 2) * strength;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translate3d(0px, 0px, 0)";
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Thin steel-cobalt scroll progress bar pinned to the top edge of the viewport.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "2px",
        background: "linear-gradient(90deg, #2563eb 0%, #60a5fa 100%)",
        transformOrigin: "0% 50%",
        scaleX,
        zIndex: 9999,
        pointerEvents: "none",
      }}
    />
  );
}
