"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { m } from "motion/react";
import { useSiteReady } from "@/lib/use-site-ready";
import { useMarqueeStuck, useNavbarHidden } from "@/lib/use-navbar-hidden";
import { Button } from "@astryxdesign/core/Button";
import { TopNav, TopNavHeading, TopNavItem } from "@astryxdesign/core/TopNav";
import { AstryxProvider } from "./astryx-provider";
import { LocaleSwitch } from "./locale-switch";
import icon from "../app/icon.png";

export function Navbar() {
  const t = useTranslations("nav");
  const ready = useSiteReady();
  const [active, setActive] = useState("");
  const hidden = useNavbarHidden();
  const marqueeStuck = useMarqueeStuck();

  const links = [
    { href: "#about", label: t("about") },
    { href: "#experience", label: t("experience") },
    { href: "#education", label: t("education") },
    { href: "#bootcamp", label: t("bootcamp") },
    { href: "#projects", label: t("projects") },
  ];

  // Scroll-spy: tandai link yang section-nya sedang lewat garis navbar.
  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    let rafId = 0;
    const measure = () => {
      rafId = 0;
      const y = 140; // posisi garis navbar + scroll offset
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= y) current = id;
      }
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

  const animateState = !ready
    ? { opacity: 0, y: -16 }
    : hidden
      ? { opacity: 1, y: "-100%" }
      : { opacity: 1, y: 0 };

  return (
    <m.header
      initial={{ opacity: 0, y: -16 }}
      animate={animateState}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={
        "fixed inset-x-0 top-0 z-40 hidden px-4 transition-[padding] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:block " +
        (marqueeStuck ? "pt-[58px]" : "pt-4") +
        (hidden ? " pointer-events-none" : "")
      }
    >
      <div className="navbar-glass mx-auto max-w-[1120px] overflow-hidden !rounded-[var(--radius-container)]">
        <AstryxProvider mode="dark">
          <TopNav
            label={t("sectionNavigation")}
            heading={
              <TopNavHeading
                headingHref="#top"
                logoLabel="Hafiz Aryan Siregar"
                logo={
                  <img
                    src={icon.src}
                    alt="Hafiz Aryan Siregar"
                    width={32}
                    height={32}
                    className="h-8 w-8 rounded-full object-cover"
                  />
                }
              />
            }
            centerContent={links.map((l) => (
              <TopNavItem
                key={l.href}
                href={l.href}
                label={l.label}
                isSelected={active === l.href.slice(1)}
              />
            ))}
            endContent={
              <div className="flex items-center gap-2">
                <LocaleSwitch />
                <Button variant="primary" size="sm" href="#contact" label={t("contact")} />
              </div>
            }
          />
        </AstryxProvider>
      </div>
    </m.header>
  );
}
