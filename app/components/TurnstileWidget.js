"use client";

import { useEffect, useRef } from "react";

/**
 * Optional invisible Cloudflare Turnstile widget.
 * Renders and activates only when NEXT_PUBLIC_TURNSTILE_SITE_KEY is configured.
 */
export default function TurnstileWidget({ onVerify }) {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const containerRef = useRef(null);
  const widgetIdRef = useRef(null);

  useEffect(() => {
    if (!siteKey || typeof window === "undefined") return;

    const renderWidget = () => {
      if (!window.turnstile || !containerRef.current || widgetIdRef.current !== null) return;
      widgetIdRef.current = window.turnstile.render(containerRef.current, {
        sitekey: siteKey,
        theme: "dark",
        size: "invisible",
        callback: (token) => onVerify?.(token),
        "expired-callback": () => onVerify?.(""),
        "error-callback": () => onVerify?.(""),
      });
    };

    if (window.turnstile) {
      renderWidget();
      return;
    }

    const scriptId = "cf-turnstile-script";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      script.onload = renderWidget;
      document.head.appendChild(script);
    } else {
      const timer = setInterval(() => {
        if (window.turnstile) {
          clearInterval(timer);
          renderWidget();
        }
      }, 200);
      return () => clearInterval(timer);
    }
  }, [siteKey, onVerify]);

  if (!siteKey) return null;
  return <div ref={containerRef} className="turnstile-slot" />;
}
