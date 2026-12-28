"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@astryxdesign/core/Button";
import { AstryxProvider } from "./astryx-provider";

const iconProps = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "size-[22px] shrink-0",
  "aria-hidden": true,
};

const icons: Record<string, ReactNode> = {
  about: (
    <svg {...iconProps}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" />
    </svg>
  ),
  experience: (
    <svg {...iconProps}>
      <rect x="3.5" y="7" width="17" height="12.5" rx="2.5" />
      <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3.5 12.5h17" />
    </svg>
  ),
  education: (
    <svg {...iconProps}>
      <path d="M2.5 9.5 12 5l9.5 4.5L12 14 2.5 9.5Z" />
      <path d="M6 11.5v4.5c0 1.4 2.7 2.8 6 2.8s6-1.4 6-2.8v-4.5" />
    </svg>
  ),
  projects: (
    <svg {...iconProps}>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
    </svg>
  ),
  contact: (
    <svg {...iconProps}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
      <path d="m4.5 7.5 7.5 5.5 7.5-5.5" />
    </svg>
  ),
};

const ids = ["about", "experience", "education", "projects", "contact"];

export function MobileDock() {
  const t = useTranslations("nav");
  const [active, setActive] = useState("");

  // Scroll-spy: section aktif = section terakhir yang top-nya sudah melewati
  // ~40% tinggi layar. Di dasar halaman, Contact selalu aktif.
  useEffect(() => {
    let rafId = 0;
    const measure = () => {
      rafId = 0;
      const line = Math.min(180, window.innerHeight * 0.22);
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const { top, bottom } = el.getBoundingClientRect();
        if (top <= line && bottom > line) current = id;
      }
      const contactEl = document.getElementById("contact");
      const atBottom = contactEl
        ? contactEl.getBoundingClientRect().bottom <= window.innerHeight + 2
        : window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 2;
      if (atBottom) current = "contact";
      setActive(current);
    };
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 flex justify-center px-5 md:hidden">
      <AstryxProvider mode="dark">
        <nav
          aria-label={t("sectionNavigation")}
          className="navbar-glass grid w-full max-w-[420px] grid-cols-5 items-center gap-1 p-1.5 !rounded-[var(--radius-container)]"
        >
          {ids.map((id) => {
            const isActive = active === id;
            return (
              <Button
                key={id}
                href={`#${id}`}
                variant={isActive ? "primary" : "ghost"}
                size="sm"
                isIconOnly
                width="100%"
                className="!px-0 !py-1"
                icon={icons[id]}
                label={t(id)}
                aria-current={isActive ? "true" : undefined}
              />
            );
          })}
        </nav>
      </AstryxProvider>
    </div>
  );
}
