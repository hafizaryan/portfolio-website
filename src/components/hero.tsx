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
import silhouette from "../assets/foto-profil-siluet-hero.png";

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

  return (
    <section
      ref={sectionRef}
      id="top"
      className="hero-poster relative isolate h-[100svh] overflow-hidden"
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
          <div className="hero-silhouette shrink-0 md:translate-x-[clamp(4rem,11vw,12rem)]">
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
        <div className="pointer-events-auto max-w-full rounded-2xl border border-ink/10 bg-base/95 px-4 py-3 md:w-[46%] md:rounded-none md:border-0 md:bg-transparent md:p-0">
          <h1 className="text-[clamp(1.5rem,7vw,2rem)] leading-[0.98] font-semibold tracking-[-0.045em] md:text-[clamp(2.5rem,5.2vw,4.5rem)]">
            <span className="sr-only">{t("name")} · </span>
            {t("role")}
          </h1>
          <p className="mt-4 hidden max-w-[28ch] text-base leading-relaxed text-muted md:block lg:text-lg">
            {t("taglineLead")} {t("taglineAccent")}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 md:mt-7 md:gap-x-5">
            <a
              href="#projects"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-ink-invert transition-colors hover:bg-surface hover:text-ink focus-visible:bg-surface focus-visible:text-ink md:px-5"
            >
              {t("viewProjects")}
              <span aria-hidden="true">↓</span>
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-11 items-center text-sm font-semibold text-ink underline underline-offset-4 transition-colors hover:text-accent focus-visible:text-accent"
            >
              {t("getInTouch")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
