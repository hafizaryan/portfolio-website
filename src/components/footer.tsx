"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { AnimatePresence, m } from "motion/react";
import { Button } from "@astryxdesign/core/Button";
import { Heading } from "@astryxdesign/core/Heading";
import { IconButton } from "@astryxdesign/core/IconButton";
import { Text } from "@astryxdesign/core/Text";
import { AstryxProvider } from "./astryx-provider";
import icon from "../app/icon.png";
import pkg from "../../package.json";

const EMAIL = "hi@hafizaryan.cv";

export function Footer() {
  const t = useTranslations("footer");
  const hero = useTranslations("hero");
  const contact = useTranslations("contact");
  const [showBackToTop, setShowBackToTop] = useState(false);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const updateHeight = () => {
      const rectHeight = footer.getBoundingClientRect().height;
      const height = Math.floor(rectHeight);
      const viewportHeight = window.visualViewport?.height ?? window.innerHeight;
      const fits = rectHeight <= viewportHeight * 0.8;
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
    window.visualViewport?.addEventListener("resize", updateHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateHeight);
      window.visualViewport?.removeEventListener("resize", updateHeight);
      document.documentElement.style.removeProperty("--footer-height");
    };
  }, []);

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>("#top");
    if (!hero) return;

    let heroBottom = 0;
    const measure = () => {
      heroBottom = hero.offsetTop + hero.offsetHeight;
      setShowBackToTop(window.scrollY > heroBottom);
    };

    const onScroll = () => {
      setShowBackToTop(window.scrollY > heroBottom);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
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
        <AstryxProvider mode="dark">
          <div className="mx-auto max-w-[1120px] px-5 pt-8 pb-[calc(5.75rem+env(safe-area-inset-bottom))] md:px-8 md:pt-12 md:pb-8">
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-12">
              <div className="flex flex-col gap-1.5">
                <Heading level={2} color="inherit">{contact("title")}</Heading>
                <Text as="p" type="body" color="secondary">{contact("lead")}</Text>
              </div>
              <div className="flex items-center gap-2 md:gap-3">
                <Button
                  variant="primary"
                  size="md"
                  href={`mailto:${EMAIL}`}
                  label={EMAIL}
                  className="flex-1 md:flex-none"
                  icon={<i className="fa-solid fa-envelope" aria-hidden="true" />}
                />
                <IconButton
                  variant="secondary"
                  size="md"
                  href="https://github.com/hafizaryan"
                  target="_blank"
                  rel="noopener noreferrer"
                  label="GitHub"
                  className="shrink-0 md:hidden"
                  icon={<i className="fa-brands fa-github" aria-hidden="true" />}
                />
                <IconButton
                  variant="secondary"
                  size="md"
                  href="https://www.linkedin.com/in/hafizaryan/"
                  target="_blank"
                  rel="noopener noreferrer"
                  label="LinkedIn"
                  className="shrink-0 md:hidden"
                  icon={<i className="fa-brands fa-linkedin" aria-hidden="true" />}
                />
                <Button
                  variant="secondary"
                  size="md"
                  href="https://github.com/hafizaryan"
                  target="_blank"
                  rel="noopener noreferrer"
                  label="GitHub"
                  className="hidden md:inline-flex"
                  icon={<i className="fa-brands fa-github" aria-hidden="true" />}
                />
                <Button
                  variant="secondary"
                  size="md"
                  href="https://www.linkedin.com/in/hafizaryan/"
                  target="_blank"
                  rel="noopener noreferrer"
                  label="LinkedIn"
                  className="hidden md:inline-flex"
                  icon={<i className="fa-brands fa-linkedin" aria-hidden="true" />}
                />
              </div>
            </div>
            <div className="mt-7 border-t border-white/10 pt-5 md:mt-10 md:pt-6">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-8">
                <a href="#top" className="inline-flex w-fit items-center gap-2.5 rounded-[var(--radius-element)] py-1 transition-opacity hover:opacity-80">
                  <Image src={icon} alt="" width={28} height={28} className="size-7 rounded-full md:size-8" />
                  <Text type="label" color="primary">{hero("name")}</Text>
                </a>
                <Text as="p" type="supporting" color="secondary" hasTabularNumbers>
                  © 2026 {hero("name")}. {t("rights")} · v{pkg.version}
                </Text>
              </div>
            </div>
          </div>
        </AstryxProvider>
      </footer>
      <AnimatePresence>
        {showBackToTop && (
          <m.div
            key="back-to-top"
            initial={{ opacity: 0, y: 14, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.85 }}
            transition={{ type: "spring", stiffness: 360, damping: 26 }}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.94 }}
            className="fixed bottom-6 right-6 z-[60] hidden md:block"
          >
            <IconButton
              variant="primary"
              size="sm"
              elevation="low"
              href="#top"
              label={t("backToTop")}
              icon={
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
              }
            />
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
