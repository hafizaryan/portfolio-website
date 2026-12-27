"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Skeleton } from "@astryxdesign/core/Skeleton";
import { SKELETON_MAX_WAIT_MS } from "@/lib/use-site-ready";

const MIN_VISIBLE_MS = 250;
const FONT_WAIT_CAP_MS = 500;
const FADE_MS = 300;

type SiteWindow = Window & { __siteReady?: boolean };

export function SiteSkeleton() {
  const pathname = usePathname();
  const isPortfolioHome =
    pathname === "/" ||
    pathname === "/id" ||
    pathname === "/id/";
  const isRootRedirect = !isPortfolioHome;
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    if (isRootRedirect) return;

    const startedAt = performance.now();
    let cancelled = false;
    let done = false;
    let hideTimer: number | undefined;
    let maxTimer: number | undefined;
    let fontTimer: number | undefined;
    let cleanupHeroImg: (() => void) | undefined;

    const reveal = () => {
      if (cancelled) return;
      setHidden(true);
      (window as SiteWindow).__siteReady = true;
      window.dispatchEvent(new Event("site-skeleton-hidden"));
    };

    const dismiss = (skipMinDelay = false) => {
      if (done || cancelled) return;
      done = true;
      window.clearTimeout(maxTimer);
      window.clearTimeout(fontTimer);
      cleanupHeroImg?.();

      const remaining = skipMinDelay
        ? 0
        : Math.max(0, MIN_VISIBLE_MS - (performance.now() - startedAt));

      if (remaining === 0) {
        reveal();
      } else {
        hideTimer = window.setTimeout(reveal, remaining);
      }
    };

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const hasSectionHash = Boolean(
      window.location.hash && window.location.hash !== "#top",
    );
    const heroSection = document.querySelector("#top");

    // Skip splash delay when not at the Hero (e.g. 404, deep-link hash, or scrolled reload).
    if (!heroSection || window.scrollY > 80 || hasSectionHash || reduceMotion) {
      dismiss(true);
      if (reduceMotion) setRemoved(true);
      return;
    }

    maxTimer = window.setTimeout(() => dismiss(false), SKELETON_MAX_WAIT_MS);

    const heroImg =
      heroSection.querySelector<HTMLImageElement>("img.hero-silhouette");

    const waitForHeroImage = (): Promise<void> => {
      if (!heroImg) return Promise.resolve();
      if (heroImg.complete) {
        return typeof heroImg.decode === "function"
          ? heroImg.decode().catch(() => undefined)
          : Promise.resolve();
      }
      return new Promise((resolve) => {
        const onSettled = () => {
          cleanup();
          if (typeof heroImg.decode === "function") {
            heroImg.decode().catch(() => undefined).finally(resolve);
          } else {
            resolve();
          }
        };
        const onError = () => {
          cleanup();
          resolve();
        };
        const cleanup = () => {
          heroImg.removeEventListener("load", onSettled);
          heroImg.removeEventListener("error", onError);
        };
        cleanupHeroImg = cleanup;
        heroImg.addEventListener("load", onSettled, { once: true });
        heroImg.addEventListener("error", onError, { once: true });
      });
    };

    // Cap font readiness so slow third-party icon CDNs never stall the Hero reveal.
    const waitForPrimaryFont = (): Promise<void> => {
      if (!document.fonts?.ready) return Promise.resolve();
      return new Promise((resolve) => {
        fontTimer = window.setTimeout(resolve, FONT_WAIT_CAP_MS);
        document.fonts.ready.then(
          () => {
            window.clearTimeout(fontTimer);
            resolve();
          },
          () => {
            window.clearTimeout(fontTimer);
            resolve();
          },
        );
      });
    };

    Promise.all([waitForHeroImage(), waitForPrimaryFont()]).then(() => {
      dismiss(false);
    });

    return () => {
      cancelled = true;
      cleanupHeroImg?.();
      window.clearTimeout(maxTimer);
      window.clearTimeout(fontTimer);
      if (hideTimer) window.clearTimeout(hideTimer);
    };
  }, [isRootRedirect]);

  useEffect(() => {
    if (!hidden || removed) return;
    const removeTimer = window.setTimeout(() => setRemoved(true), FADE_MS + 40);
    return () => window.clearTimeout(removeTimer);
  }, [hidden, removed]);

  if (isRootRedirect || removed) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy={!hidden}
      onTransitionEnd={(e) => {
        if (
          e.target === e.currentTarget &&
          e.propertyName === "opacity" &&
          hidden
        ) {
          setRemoved(true);
        }
      }}
      className={`site-skeleton${hidden ? " is-hidden" : ""}`}
    >
      <span className="sr-only">Loading</span>

      <div className="fixed inset-x-0 top-4 z-10 hidden px-4 md:block">
        <div className="mx-auto flex h-[50px] max-w-[1120px] items-center justify-between rounded-[var(--radius-container)] border border-rule bg-surface-raised px-4">
          <Skeleton width={32} height={32} radius="rounded" index={0} />
          <div className="flex items-center gap-4">
            <Skeleton width={44} height={14} radius={2} index={1} />
            <Skeleton width={68} height={14} radius={2} index={2} />
            <Skeleton width={60} height={14} radius={2} index={3} />
            <Skeleton width={60} height={14} radius={2} index={4} />
            <Skeleton width={52} height={14} radius={2} index={5} />
          </div>
          <div className="flex items-center gap-2">
            <Skeleton width={82} height={28} radius={3} index={6} />
            <Skeleton width={72} height={28} radius={3} index={7} />
          </div>
        </div>
      </div>

      <div className="mx-auto hidden h-[100svh] max-w-[1120px] items-center justify-between gap-12 px-8 pt-20 md:flex">
        <div className="flex max-w-md flex-col gap-5">
          <div className="flex flex-col gap-3">
            <Skeleton width={320} height={48} radius={3} index={1} />
            <Skeleton width={240} height={48} radius={3} index={2} />
          </div>
          <div className="flex flex-col gap-2">
            <Skeleton width={300} height={16} radius={2} index={3} />
            <Skeleton width={220} height={16} radius={2} index={4} />
          </div>
          <div className="mt-2 flex items-center gap-3">
            <Skeleton width={116} height={32} radius={3} index={5} />
            <Skeleton width={104} height={32} radius={3} index={6} />
          </div>
        </div>
        <Skeleton width={360} height={460} radius={4} index={2} />
      </div>

      <div className="relative flex min-h-[100svh] flex-col md:hidden">
        <div className="relative z-30 flex items-center justify-between px-5 pt-[max(0.75rem,env(safe-area-inset-top))]">
          <div className="flex min-h-[44px] items-center">
            <Skeleton width={112} height={13} radius={2} index={0} />
          </div>
          <div className="flex min-h-[44px] items-center gap-2">
            <Skeleton width={32} height={12} radius={2} index={1} />
            <Skeleton width={3} height={12} radius={1} index={2} />
            <Skeleton width={32} height={12} radius={2} index={3} />
          </div>
        </div>

        <div className="relative z-30 mx-auto w-full max-w-[1120px] px-5 pt-4">
          <div className="flex flex-col gap-[5px]">
            <Skeleton
              width="66%"
              height="clamp(2.5rem,11.8vw,3.3rem)"
              radius={3}
              index={4}
            />
            <Skeleton
              width="60%"
              height="clamp(2.5rem,11.8vw,3.3rem)"
              radius={3}
              index={5}
            />
          </div>
          <div className="mt-3 flex max-w-[30ch] flex-col gap-2">
            <Skeleton width="88%" height={13} radius={2} index={6} />
            <Skeleton width="60%" height={13} radius={2} index={7} />
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
            <Skeleton width={112} height={44} radius={3} index={8} />
            <Skeleton width={102} height={44} radius={3} index={9} />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center">
          <div
            className="hero-silhouette shrink-0 translate-x-[6%]"
            style={{ aspectRatio: "1 / 0.879375" }}
          >
            <Skeleton width="100%" height="100%" radius={4} index={10} />
          </div>
        </div>
      </div>
      <div className="fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 flex justify-center px-5 md:hidden">
        <div className="grid w-full max-w-[420px] grid-cols-5 gap-1 rounded-[var(--radius-container)] border border-rule bg-surface-raised p-1.5">
          <Skeleton width="100%" height={44} radius={3} index={0} />
          <Skeleton width="100%" height={44} radius={3} index={1} />
          <Skeleton width="100%" height={44} radius={3} index={2} />
          <Skeleton width="100%" height={44} radius={3} index={3} />
          <Skeleton width="100%" height={44} radius={3} index={4} />
        </div>
      </div>
    </div>
  );
}
