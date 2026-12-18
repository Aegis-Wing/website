"use client";

import { useEffect, useRef } from "react";

/**
 * Subtle, non-distracting ambient electrical arc generator.
 * Uses only the unified Aegis Wing palette:
 *   Lightning Cobalt (#3b82f6 / #60a5fa) & Acid Lime (#b8ff00)
 * Respects prefers-reduced-motion and pauses when tab is hidden.
 */
export default function AmbientElectricCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    let animId = 0;
    let width = 0;
    let height = 0;
    let arcs = [];
    let lastSpawn = 0;
    let nextDelay = 900 + Math.random() * 1400;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const generateBolt = (x1, y1, x2, y2, displacement, depth = 0) => {
      const points = [{ x: x1, y: y1 }];
      const steps = depth === 0 ? 7 + Math.floor(Math.random() * 4) : 4;
      for (let i = 1; i < steps; i++) {
        const t = i / steps;
        const bx = x1 + (x2 - x1) * t + (Math.random() - 0.5) * displacement;
        const by = y1 + (y2 - y1) * t + (Math.random() - 0.5) * displacement;
        points.push({ x: bx, y: by });
      }
      points.push({ x: x2, y: y2 });
      return points;
    };

    const spawnArc = (now) => {
      // Bias arcs toward the outer perimeter so the headline stays uncluttered
      const fromLeft = Math.random() < 0.5;
      const startX = fromLeft ? Math.random() * width * 0.28 : width * (0.72 + Math.random() * 0.28);
      const startY = Math.random() * height * 0.85;
      const angle = (Math.random() - 0.5) * Math.PI * 1.4;
      const len = 110 + Math.random() * 180;
      const endX = Math.max(0, Math.min(width, startX + Math.cos(angle) * len));
      const endY = Math.max(0, Math.min(height, startY + Math.sin(angle) * len));

      const isLime = Math.random() < 0.34;
      const color = isLime ? "#b8ff00" : Math.random() < 0.5 ? "#3b82f6" : "#60a5fa";
      const mainPoints = generateBolt(startX, startY, endX, endY, 34, 0);

      // Add 1 subtle branch occasionally
      let branch = null;
      if (Math.random() < 0.55 && mainPoints.length > 3) {
        const mid = mainPoints[Math.floor(mainPoints.length * 0.45)];
        const bAngle = angle + (Math.random() < 0.5 ? 0.55 : -0.55);
        const bLen = 45 + Math.random() * 65;
        branch = generateBolt(
          mid.x,
          mid.y,
          mid.x + Math.cos(bAngle) * bLen,
          mid.y + Math.sin(bAngle) * bLen,
          16,
          1
        );
      }

      arcs.push({
        mainPoints,
        branch,
        color,
        born: now,
        duration: 620 + Math.random() * 520,
        maxAlpha: isLime ? 0.36 : 0.44,
      });
    };

    const drawPath = (pts, alpha, color, lineWidth) => {
      if (!pts || pts.length < 2) return;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) {
        ctx.lineTo(pts[i].x, pts[i].y);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.globalAlpha = alpha;
      ctx.shadowColor = color;
      ctx.shadowBlur = 14;
      ctx.stroke();
      ctx.restore();
    };

    const render = (now) => {
      animId = requestAnimationFrame(render);
      if (document.hidden) return;

      ctx.clearRect(0, 0, width, height);

      if (now - lastSpawn > nextDelay && arcs.length < 3) {
        spawnArc(now);
        lastSpawn = now;
        nextDelay = 1000 + Math.random() * 1900;
      }

      arcs = arcs.filter((arc) => {
        const age = now - arc.born;
        if (age >= arc.duration) return false;
        const progress = age / arc.duration;
        // Quick electric snap in, smooth fade out
        const envelope =
          progress < 0.14
            ? progress / 0.14
            : progress < 0.28
            ? 0.45 + Math.random() * 0.4
            : Math.pow(1 - (progress - 0.28) / 0.72, 1.8);
        const alpha = arc.maxAlpha * Math.max(0, Math.min(1, envelope));
        drawPath(arc.mainPoints, alpha, arc.color, 1.4);
        drawPath(arc.mainPoints, alpha * 0.45, "#ffffff", 0.7);
        if (arc.branch) {
          drawPath(arc.branch, alpha * 0.65, arc.color, 1.0);
        }
        return true;
      });
    };

    resize();
    window.addEventListener("resize", resize);
    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}
