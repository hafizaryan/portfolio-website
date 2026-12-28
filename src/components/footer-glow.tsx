"use client";

import { useEffect, useId, useRef, useState } from "react";
import { setNavbarScrollLock } from "@/lib/use-navbar-hidden";

const BAR_COUNT = 9;
const VIEWBOX_W = 1271;
const VIEWBOX_H = 599;
const SLOT_W = VIEWBOX_W / BAR_COUNT;
const BAR_W = SLOT_W * 1.23;
const CENTER_INDEX = (BAR_COUNT - 1) / 2;

const BARS = Array.from({ length: BAR_COUNT }, (_, i) => {
  const dist = Math.abs(i - CENTER_INDEX) / CENTER_INDEX;
  const height = 0.98 * VIEWBOX_H * (0.55 + 0.45 * (1 - Math.pow(dist, 1.24)));
  return {
    x: i * SLOT_W - (BAR_W - SLOT_W) / 2,
    y: VIEWBOX_H - height,
    width: BAR_W,
    height,
  };
});

const SNAP_DELAY_MS = 450;
const SNAP_FALLBACK_MS = 1200;
const SNAP_THRESHOLD = 0.02;

/**
 * Elastic bottom pull-and-snap-back glow placed directly below Footer.
 * Uses an in-flow spacer + passive scroll tracking + smooth snap-back so
 * scrolling stays 100% native with zero wheel/touch hijacking.
 */
export function FooterGlow() {
  const rootRef = useRef<HTMLDivElement>(null);
  const riseRef = useRef<HTMLDivElement>(null);
  const [svgMounted, setSvgMounted] = useState(false);
  const uid = useId().replace(/:/g, "");
  const gradId = `footer-glow-grad-${uid}`;
  const blurId = `footer-glow-blur-${uid}`;

  // Defer SVG mount until browser is idle so initial paint stays fast.
  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(() => setSvgMounted(true), { timeout: 400 });
      return () => win.cancelIdleCallback?.(id);
    }
    const id = window.setTimeout(() => setSvgMounted(true), 0);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const rise = riseRef.current;
    if (!root || !rise) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;
    let snapTimer: number | null = null;
    let fallbackTimer: number | null = null;
    let isSnapping = false;
    let activeCleanup: (() => void) | null = null;

    const clearSnapTimer = () => {
      if (snapTimer !== null) {
        window.clearTimeout(snapTimer);
        snapTimer = null;
      }
    };

    const finishSnap = () => {
      if (fallbackTimer !== null) {
        window.clearTimeout(fallbackTimer);
        fallbackTimer = null;
      }
      if (activeCleanup) {
        const fn = activeCleanup;
        activeCleanup = null;
        fn();
      }
      isSnapping = false;
      setNavbarScrollLock(false);
      scheduleMeasure();
    };

    const snapBack = () => {
      snapTimer = null;
      if (motionQuery.matches) return;

      const rect = root.getBoundingClientRect();
      const exposed = window.innerHeight - rect.top;
      if (exposed <= 1 || window.scrollY < exposed - 1) return;

      isSnapping = true;
      setNavbarScrollLock(true);

      const onScrollEnd = () => finishSnap();
      window.addEventListener("scrollend", onScrollEnd, { once: true });
      activeCleanup = () => window.removeEventListener("scrollend", onScrollEnd);

      window.scrollTo({
        top: Math.max(0, window.scrollY - exposed),
        behavior: "smooth",
      });

      fallbackTimer = window.setTimeout(finishSnap, SNAP_FALLBACK_MS);
    };

    const measure = () => {
      rafId = 0;
      if (motionQuery.matches) {
        clearSnapTimer();
        rise.style.transform = "scaleY(0)";
        rise.style.willChange = "auto";
        return;
      }

      const rect = root.getBoundingClientRect();
      if (rect.height <= 0) return;

      const exposed = window.innerHeight - rect.top;
      const ratio = Math.max(0, Math.min(1, exposed / rect.height));

      rise.style.transform = `scaleY(${ratio.toFixed(4)})`;
      rise.style.willChange = ratio > 0 && ratio < 1 ? "transform" : "auto";

      if (isSnapping) return;

      if (ratio <= SNAP_THRESHOLD || window.scrollY < exposed - 1) {
        clearSnapTimer();
        return;
      }

      clearSnapTimer();
      snapTimer = window.setTimeout(snapBack, SNAP_DELAY_MS);
    };

    const scheduleMeasure = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(measure);
    };

    // Intercept #contact clicks so they land flush with the footer bottom
    // rather than overshooting into the 55vh pull spacer underneath.
    const handleContactAnchor = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element)) return;

      const anchor = event.target.closest<HTMLAnchorElement>('a[href="#contact"]');
      if (!anchor) return;

      const footer = document.getElementById("contact");
      if (!footer) return;

      event.preventDefault();
      clearSnapTimer();
      const footerBottomDocY = footer.getBoundingClientRect().bottom + window.scrollY;
      const targetTop = Math.max(0, footerBottomDocY - window.innerHeight);

      window.scrollTo({
        top: targetTop,
        behavior: motionQuery.matches ? "auto" : "smooth",
      });

      if (window.location.hash !== "#contact") {
        window.history.pushState(null, "", "#contact");
      }
    };

    measure();
    window.addEventListener("scroll", scheduleMeasure, { passive: true });
    window.addEventListener("resize", scheduleMeasure);
    motionQuery.addEventListener("change", scheduleMeasure);
    document.addEventListener("click", handleContactAnchor);

    return () => {
      window.removeEventListener("scroll", scheduleMeasure);
      window.removeEventListener("resize", scheduleMeasure);
      motionQuery.removeEventListener("change", scheduleMeasure);
      document.removeEventListener("click", handleContactAnchor);
      window.cancelAnimationFrame(rafId);
      clearSnapTimer();
      if (fallbackTimer !== null) window.clearTimeout(fallbackTimer);
      if (activeCleanup) activeCleanup();
      setNavbarScrollLock(false);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="footer-glow"
      aria-hidden="true"
      data-slot="footer-glow"
    >
      <div ref={riseRef} className="footer-glow-rise">
        {svgMounted && (
          <svg
            className="footer-glow-svg"
            viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={gradId} x1="0" y1="1" x2="0" y2="0">
                <stop offset="0" stopColor="var(--footer-glow-core)" stopOpacity="0.92" />
                <stop offset="0.24" stopColor="var(--footer-glow-core)" stopOpacity="0.72" />
                <stop offset="0.48" stopColor="var(--footer-glow-mid)" stopOpacity="0.48" />
                <stop offset="0.72" stopColor="var(--footer-glow-edge)" stopOpacity="0.24" />
                <stop offset="1" stopColor="var(--footer-glow-edge)" stopOpacity="0" />
              </linearGradient>
              <filter id={blurId} x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="15" />
              </filter>
            </defs>
            {BARS.map((bar, i) => (
              <g key={i} filter={`url(#${blurId})`}>
                <rect
                  x={bar.x}
                  y={bar.y}
                  width={bar.width}
                  height={bar.height}
                  fill={`url(#${gradId})`}
                />
              </g>
            ))}
          </svg>
        )}
      </div>
    </div>
  );
}
