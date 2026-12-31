"use client";

import { useEffect } from "react";

const TARGET_SELECTOR =
  ".btn-3d-lime, .btn-3d-cobalt, .btn-3d-glass, .header-cta, .header-mail-link, .spiral-mini-cta, .filter-pill, .glass-footer-trigger, .glass-footer-close";

const ATTRACT_RADIUS = 125;

/**
 * Venom-style SVG metaball liquid attraction controller.
 * Mounts a single global #aegis-venom-goo SVG filter and attaches a
 * real-time liquid goo layer behind every button's crisp text so a
 * fluid metaball tendril physically reaches out toward the cursor.
 */
export default function LiquidMagneticController() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const tracked = new WeakMap();
    const activeEls = new Set();

    const ensureVenomLayer = (el) => {
      if (tracked.has(el)) return tracked.get(el);

      // Wrap existing button contents in a sharp z-index: 2 span if not already wrapped
      el.classList.add("venom-btn-host");

      const layer = document.createElement("span");
      layer.className = "venom-goo-layer";
      layer.setAttribute("aria-hidden", "true");

      const bodyBlob = document.createElement("span");
      bodyBlob.className = "venom-body-blob";

      const dropMain = document.createElement("span");
      dropMain.className = "venom-drop venom-drop-main";

      const dropTrail = document.createElement("span");
      dropTrail.className = "venom-drop venom-drop-trail";

      layer.appendChild(bodyBlob);
      layer.appendChild(dropTrail);
      layer.appendChild(dropMain);
      el.insertBefore(layer, el.firstChild);

      const state = { layer, bodyBlob, dropMain, dropTrail };
      tracked.set(el, state);
      return state;
    };

    const resetEl = (el) => {
      const state = tracked.get(el);
      el.style.setProperty("--mag-x", "0px");
      el.style.setProperty("--mag-y", "0px");
      el.removeAttribute("data-liquid-hover");
      if (state) {
        state.dropMain.style.transform = "translate3d(-50%, -50%, 0) scale(0.2)";
        state.dropMain.style.opacity = "0";
        state.dropTrail.style.transform = "translate3d(-50%, -50%, 0) scale(0.2)";
        state.dropTrail.style.opacity = "0";
        state.bodyBlob.style.transform = "scale(1, 1)";
      }
    };

    const onPointerMove = (e) => {
      const buttons = document.querySelectorAll(TARGET_SELECTOR);

      // Pick ONLY the single closest button within ATTRACT_RADIUS so adjacent buttons never clash
      let closestEl = null;
      let closestRect = null;
      let minEdgeDist = ATTRACT_RADIUS;

      for (const el of buttons) {
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;

        if (
          e.clientX < rect.left - ATTRACT_RADIUS ||
          e.clientX > rect.right + ATTRACT_RADIUS ||
          e.clientY < rect.top - ATTRACT_RADIUS ||
          e.clientY > rect.bottom + ATTRACT_RADIUS
        ) {
          continue;
        }

        const edgeDx = Math.max(rect.left - e.clientX, 0, e.clientX - rect.right);
        const edgeDy = Math.max(rect.top - e.clientY, 0, e.clientY - rect.bottom);
        const edgeDist = Math.hypot(edgeDx, edgeDy);

        if (edgeDist < minEdgeDist) {
          minEdgeDist = edgeDist;
          closestEl = el;
          closestRect = rect;
        }
      }

      // Reset any previously active buttons that are no longer the single closest one
      for (const el of activeEls) {
        if (el !== closestEl) {
          resetEl(el);
          activeEls.delete(el);
        }
      }

      if (!closestEl || !closestRect) return;

      const state = ensureVenomLayer(closestEl);
      activeEls.add(closestEl);

      const cx = closestRect.left + closestRect.width / 2;
      const cy = closestRect.top + closestRect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const strength = 1 - minEdgeDist / ATTRACT_RADIUS;

      // Measure real pixel clearance to ANY neighboring button on each side (using center comparison)
      let hasNeighborLeft = false;
      let hasNeighborRight = false;
      let hasNeighborTop = false;
      let hasNeighborBottom = false;

      for (const other of buttons) {
        if (other === closestEl) continue;
        const oRect = other.getBoundingClientRect();
        if (oRect.width === 0 || oRect.height === 0) continue;

        const oCx = oRect.left + oRect.width / 2;
        const oCy = oRect.top + oRect.height / 2;
        const sameRow = oRect.bottom > closestRect.top - 28 && oRect.top < closestRect.bottom + 28;
        const sameCol = oRect.right > closestRect.left - 28 && oRect.left < closestRect.right + 28;

        if (sameRow) {
          if (oCx < cx && closestRect.left - oRect.right < 56) hasNeighborLeft = true;
          if (oCx > cx && oRect.left - closestRect.right < 56) hasNeighborRight = true;
        }
        if (sameCol) {
          if (oCy < cy && closestRect.top - oRect.bottom < 56) hasNeighborTop = true;
          if (oCy > cy && oRect.top - closestRect.bottom < 56) hasNeighborBottom = true;
        }
      }

      // Zero pull toward any side that has a nearby neighbor button
      const pullX = Math.max(hasNeighborLeft ? 0 : -10, Math.min(hasNeighborRight ? 0 : 10, dx * strength * 0.18));
      const pullY = Math.max(hasNeighborTop ? 0 : -8, Math.min(hasNeighborBottom ? 0 : 8, dy * strength * 0.2));

      closestEl.style.setProperty("--mag-x", `${pullX.toFixed(1)}px`);
      closestEl.style.setProperty("--mag-y", `${pullY.toFixed(1)}px`);
      closestEl.setAttribute("data-liquid-hover", "true");

      // On any side with a neighbor, keep droplet strictly INSIDE the button body so overlap is impossible
      const halfW = closestRect.width / 2;
      const halfH = closestRect.height / 2;
      const maxLeft = hasNeighborLeft ? Math.max(0, halfW - 26) : halfW + 19;
      const maxRight = hasNeighborRight ? Math.max(0, halfW - 26) : halfW + 19;
      const maxUp = hasNeighborTop ? Math.max(0, halfH - 22) : halfH + 17;
      const maxDown = hasNeighborBottom ? Math.max(0, halfH - 22) : halfH + 17;

      const reachX = Math.max(-maxLeft, Math.min(maxRight, dx * (0.46 + strength * 0.38)));
      const reachY = Math.max(-maxUp, Math.min(maxDown, dy * (0.46 + strength * 0.38)));

      const trailX = reachX * 0.52;
      const trailY = reachY * 0.52;

      const mainScale = (0.62 + strength * 0.48).toFixed(2);
      const trailScale = (0.68 + strength * 0.42).toFixed(2);

      state.dropMain.style.opacity = "1";
      state.dropMain.style.transform = `translate3d(calc(-50% + ${reachX.toFixed(1)}px), calc(-50% + ${reachY.toFixed(1)}px), 0) scale(${mainScale})`;

      state.dropTrail.style.opacity = "1";
      state.dropTrail.style.transform = `translate3d(calc(-50% + ${trailX.toFixed(1)}px), calc(-50% + ${trailY.toFixed(1)}px), 0) scale(${trailScale})`;

      state.bodyBlob.style.transform = "scale(1.03, 1.03)";
    };

    const resetAll = () => {
      for (const el of activeEls) resetEl(el);
      activeEls.clear();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", resetAll);
    window.addEventListener("blur", resetAll);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", resetAll);
      window.removeEventListener("blur", resetAll);
      resetAll();
    };
  }, []);

  return (
    <svg
      aria-hidden="true"
      width="0"
      height="0"
      style={{ position: "fixed", width: 0, height: 0, pointerEvents: "none" }}
    >
      <defs>
        <filter id="aegis-venom-goo" x="-60%" y="-80%" width="220%" height="260%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="7.5" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="
              1 0 0 0 0
              0 1 0 0 0
              0 0 1 0 0
              0 0 0 24 -10"
            result="goo"
          />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
      </defs>
    </svg>
  );
}
