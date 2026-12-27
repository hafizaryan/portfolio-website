"use client";

import { useRef } from "react";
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
import { LocaleSwitch } from "./locale-switch";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero() {
  const t = useTranslations("hero");
  const sectionRef = useRef<HTMLElement>(null);
  const ready = useSiteReady();
  const reduceMotion = useReducedMotion();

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
      className="hero-poster sticky top-0 z-0 isolate min-h-[100svh] overflow-hidden md:h-[100svh]"
    >
      <m.div
        style={{
          y: reduceMotion ? 0 : coverY,
          scale: reduceMotion ? 1 : coverScale,
        }}
        className="relative flex min-h-[100svh] flex-col md:absolute md:inset-0 md:block md:min-h-0"
      >
        <m.div
          aria-hidden="true"
          style={{ y: reduceMotion ? 0 : paperY }}
          className="hero-paper pointer-events-none absolute -inset-[120px] z-0"
        />

        <div className="relative z-30 flex items-center justify-between px-5 pt-[max(0.75rem,env(safe-area-inset-top))] md:hidden">
          <a
            href="#top"
            className="inline-flex min-h-[44px] items-center text-[13px] font-medium tracking-[-0.01em] text-ink"
          >
            {t("name")}
          </a>
          <LocaleSwitch tone="light" />
        </div>

        <div className="pointer-events-none relative z-30 mx-auto w-full max-w-[1120px] px-5 pt-4 md:flex md:h-full md:items-center md:px-8 md:pt-16">
          <div className="pointer-events-auto w-full md:w-[46%]">
            <h1 className="text-[clamp(2.85rem,13.5vw,3.75rem)] leading-[0.92] font-semibold tracking-[-0.048em] text-ink md:text-[clamp(2.5rem,5.2vw,4.5rem)] md:leading-[0.98] md:tracking-[-0.045em]">
              <span className="sr-only">{t("name")} · </span>
              {t("role")}
            </h1>
            <div className="mt-3 max-w-[30ch] md:mt-4 md:max-w-[28ch]">
              <Text as="p" type="large" color="secondary" className="text-[0.95rem] leading-[1.45] md:text-[1rem] md:leading-relaxed lg:text-lg">
                {t("taglineLead")} {t("taglineAccent")}
              </Text>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 md:mt-7 md:gap-x-5">
              <Button variant="primary" size="md" href="#projects" label={t("viewProjects")} />
              <Button variant="ghost" size="md" href="#contact" label={t("getInTouch")} />
            </div>
          </div>
        </div>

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
            <div className="hero-silhouette shrink-0 translate-x-[6%] md:translate-x-[clamp(4.5rem,12.5vw,13.5rem)]">
              <Image
                src={silhouette}
                alt=""
                priority
                fetchPriority="high"
                sizes="(max-width: 767px) 132vw, calc(108.03svh - 73px)"
                className="block h-auto w-full -scale-x-100"
              />
            </div>
          </m.div>
        </m.div>
      </m.div>

      <m.div
        aria-hidden="true"
        style={{ opacity: reduceMotion ? 0 : coverDim }}
        className="pointer-events-none absolute inset-0 z-40 bg-base"
      />
    </section>
  );
}
