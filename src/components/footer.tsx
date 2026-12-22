"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { AnimatePresence, m } from "motion/react";
import { localePath } from "@/i18n/paths";
import icon from "../app/icon.png";

export function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");
  const hero = useTranslations("hero");
  const locale = useLocale();
  const nextLocale = locale === "en" ? "id" : "en";
  const [showBackToTop, setShowBackToTop] = useState(false);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const updateHeight = () => {
      const height = Math.ceil(footer.getBoundingClientRect().height);
      const fits = height <= window.innerHeight;
      footer.toggleAttribute("data-footer-in-flow", !fits);
      document.documentElement.style.setProperty(
        "--footer-height",
        fits ? `${height}px` : "0px",
      );
    };

    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(footer);
    window.addEventListener("resize", updateHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateHeight);
      document.documentElement.style.removeProperty("--footer-height");
    };
  }, []);

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>("#top");
    if (!hero) return;

    const updateVisibility = () => {
      setShowBackToTop(window.scrollY > hero.offsetTop + hero.offsetHeight);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  return (
    <>
      <footer
        ref={footerRef}
        className="site-footer fixed inset-x-0 bottom-0 z-10 w-full border-t border-ink-invert/15"
        onFocus={(event) => {
          const footer = event.currentTarget;
          if (!event.target.matches(":focus-visible") || footer.hasAttribute("data-footer-in-flow")) return;
          const content = footer.previousElementSibling;
          if (content && content.getBoundingClientRect().bottom > event.target.getBoundingClientRect().top) {
            window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" });
          }
        }}
      >
        <div className="mx-auto max-w-[1120px] px-5 pt-7 pb-[calc(6rem+env(safe-area-inset-bottom))] md:px-8 md:pt-9 md:pb-6">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-8">
            <a href="#top" className="inline-flex w-fit min-h-11 items-center gap-3 rounded-control text-lg font-semibold tracking-tight transition-colors md:text-xl">
              <Image src={icon} alt="" width={36} height={36} className="size-9 rounded-full" />
              {hero("name")}
            </a>
            <nav aria-label={t("navigation")} className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-medium md:gap-x-7">
              <a href="#about" className="inline-flex min-h-11 items-center rounded-control transition-colors">{nav("about")}</a>
              <a href="#projects" className="inline-flex min-h-11 items-center rounded-control transition-colors">{nav("projects")}</a>
              <a href="#contact" className="footer-contact inline-flex min-h-11 items-center gap-2 rounded-control border border-ink-invert/25 px-3 text-surface transition-colors md:px-4">
                {nav("contact")} <span aria-hidden="true">↗</span>
              </a>
            </nav>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 border-t border-ink-invert/15 pt-3 md:mt-6 md:pt-5">
            <p className="text-xs leading-relaxed text-muted">© 2026 {hero("name")}. {t("rights")}</p>
            <a href="#top" className="inline-flex min-h-11 items-center gap-2 rounded-control text-xs font-medium text-surface transition-colors md:hidden">
              {t("backToTop")} <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
      </footer>
      <button
        type="button"
        onClick={() => window.location.replace(localePath(nextLocale) + window.location.hash)}
        aria-label={
          nextLocale === "id"
            ? "Ganti ke Bahasa Indonesia"
            : "Switch to English"
        }
        className="fixed top-[max(1rem,env(safe-area-inset-top))] right-5 z-[60] flex h-12 w-12 items-center justify-center rounded-full border border-ink-invert/25 bg-ink font-mono text-xs font-semibold uppercase text-ink-invert shadow-lg transition-colors active:scale-95 hover:border-accent hover:text-accent md:hidden"
      >
        {locale.toUpperCase()}
      </button>
      <AnimatePresence>
        {showBackToTop && (
          <m.a
            key="back-to-top"
            href="#top"
            aria-label={t("backToTop")}
            initial={{ opacity: 0, y: 14, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.85 }}
            transition={{ type: "spring", stiffness: 360, damping: 26 }}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.94 }}
            className="fixed bottom-6 right-6 z-[60] hidden h-12 w-12 items-center justify-center rounded-full border border-ink-invert/25 bg-ink text-ink-invert shadow-lg transition-colors hover:border-accent hover:text-accent md:flex"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 19V5M6 11l6-6 6 6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </m.a>
        )}
      </AnimatePresence>
    </>
  );
}
