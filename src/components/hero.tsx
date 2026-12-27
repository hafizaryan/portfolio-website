"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import {
  m,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useSiteReady } from "@/lib/use-site-ready";
import { Button } from "@astryxdesign/core/Button";
import { Text } from "@astryxdesign/core/Text";
import silhouette from "../assets/foto-profil-siluet-hero.webp";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const ROLE_KEYS = ["role", "roleAi"] as const;
const ROLE_INTERVAL_MS = 3000;

export function Hero() {
  const t = useTranslations("hero");
  const sectionRef = useRef<HTMLElement>(null);
  const ready = useSiteReady();
  const reduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const activeRole = reduceMotion ? ROLE_KEYS[0] : ROLE_KEYS[roleIndex];

  useEffect(() => {
    if (!ready || reduceMotion) return;

    const interval = window.setInterval(() => {
      setRoleIndex((index) => (index + 1) % ROLE_KEYS.length);
    }, ROLE_INTERVAL_MS);

    return () => window.clearInterval(interval);
  }, [ready, reduceMotion]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const paperY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const silhouetteY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const silhouetteScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  // Hero sinks and dims as the sections above it slide across like a curtain.
  const coverY = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const coverScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);
  const coverDim = useTransform(scrollYProgress, [0, 1], [0, 0.45]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="hero-poster sticky top-0 z-0 isolate h-[100svh] overflow-hidden"
    >
      <m.div
        style={{
          y: reduceMotion ? 0 : coverY,
          scale: reduceMotion ? 1 : coverScale,
        }}
        className="absolute inset-0"
      >
        <m.div
          aria-hidden="true"
          style={{ y: reduceMotion ? 0 : paperY }}
          className="hero-paper pointer-events-none absolute -inset-[120px] z-0"
        />

        <m.div
          style={{
            y: reduceMotion ? 0 : silhouetteY,
            scale: reduceMotion ? 1 : silhouetteScale,
          }}
          className="hero-silhouette-wrap pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center"
          aria-hidden="true"
        >
          <m.div
            initial={{ y: 36, scale: 0.95 }}
            animate={
              ready
                ? { y: 0, scale: 1 }
                : { y: 36, scale: 0.95 }
            }
            transition={{ duration: 0.8, ease: EASE_OUT }}
            className="flex justify-center"
          >
            <div className="hero-silhouette shrink-0 md:translate-x-[clamp(4.5rem,12.5vw,13.5rem)]">
              <Image
                src={silhouette}
                alt=""
                priority
                sizes="calc(108.03svh - 73px)"
                className="block h-auto w-full -scale-x-100"
              />
            </div>
          </m.div>
        </m.div>

        <div className="pointer-events-none relative z-30 mx-auto flex h-full max-w-[1120px] items-end px-5 pb-[calc(6.5rem+env(safe-area-inset-bottom))] md:items-center md:px-8 md:pt-16 md:pb-0">
          <div className="pointer-events-auto w-full max-w-[23rem] rounded-[var(--radius-container)] border border-ink/10 bg-base/95 px-4 py-3 md:w-[46%] md:max-w-none md:rounded-none md:border-0 md:bg-transparent md:p-0">
            <div className="relative">
              <h1 className="flex-1 text-[clamp(1.5rem,7vw,2rem)] leading-[0.98] font-semibold tracking-[-0.045em] md:text-[clamp(2.5rem,5.2vw,4.5rem)]">
                <span className="sr-only">{t("name")} · {t("role")}</span>
                <span aria-hidden="true" className="grid items-center">
                  {ROLE_KEYS.map((role) => (
                    <span key={role} className="invisible col-start-1 row-start-1">
                      {t(role)}
                    </span>
                  ))}
                  <m.span
                    key={activeRole}
                    initial={ready && !reduceMotion ? { opacity: 0, y: 6 } : false}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.24, ease: EASE_OUT }}
                    className="col-start-1 row-start-1"
                  >
                    {t(activeRole)}
                  </m.span>
                </span>
              </h1>
            </div>
            <div className="mt-4 hidden max-w-[28ch] md:block">
              <Text as="p" type="large" color="secondary" className="leading-relaxed lg:text-lg">
                {t("taglineLead")} {t("taglineAccent")}
              </Text>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 md:mt-7 md:gap-x-5">
              <Button variant="primary" size="md" href="#projects" label={t("viewProjects")} />
              <Button variant="ghost" size="md" href="#contact" label={t("getInTouch")} />
            </div>
          </div>
        </div>
      </m.div>

      <m.div
        aria-hidden="true"
        style={{ opacity: reduceMotion ? 0 : coverDim }}
        className="pointer-events-none absolute inset-0 z-40 bg-base"
      />
    </section>
  );
}
