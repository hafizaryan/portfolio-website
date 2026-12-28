"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Enables global inertial smooth scrolling via Lenis while preserving:
 * - `prefers-reduced-motion: reduce` (falls back to native scroll)
 * - In-page anchor links (`#top`, `#about`, ..., `#contact`) with dynamic
 *   `scroll-padding-top` offset and full bottom reveal for `#contact`
 * - Native scroll inside nested scrollable regions (carousels, etc.)
 */
export function SmoothScroll() {
  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;

    const handleAnchorClick = (event: MouseEvent) => {
      if (!lenis || event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;

      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;

      const id = decodeURIComponent(hash.slice(1));
      if (!id) return;

      if (id === "top") {
        event.preventDefault();
        lenis.scrollTo(0, { duration: 0.75 });
        if (window.location.hash !== hash) {
          window.history.pushState(null, "", hash);
        }
        return;
      }

      if (id === "contact") {
        event.preventDefault();
        lenis.scrollTo(document.documentElement.scrollHeight, { duration: 0.75 });
        if (window.location.hash !== hash) {
          window.history.pushState(null, "", hash);
        }
        return;
      }

      const section = document.getElementById(id);
      if (!section) return;

      event.preventDefault();
      const paddingTop =
        Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      lenis.scrollTo(section, {
        offset: -paddingTop,
        duration: 0.75,
      });

      if (window.location.hash !== hash) {
        window.history.pushState(null, "", hash);
      }
    };

    const mount = () => {
      if (lenis || motionQuery.matches) return;
      lenis = new Lenis({
        autoRaf: true,
        lerp: 0.16,
        smoothWheel: true,
        wheelMultiplier: 1.2,
        syncTouch: true,
        syncTouchLerp: 0.1,
        touchMultiplier: 1.1,
        gestureOrientation: "vertical",
        allowNestedScroll: true,
      });
      document.addEventListener("click", handleAnchorClick);
    };

    const unmount = () => {
      document.removeEventListener("click", handleAnchorClick);
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
    };

    const onMotionChange = () => {
      if (motionQuery.matches) unmount();
      else mount();
    };

    mount();
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      motionQuery.removeEventListener("change", onMotionChange);
      unmount();
    };
  }, []);

  return null;
}
