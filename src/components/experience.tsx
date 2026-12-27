"use client";

import { useTranslations } from "next-intl";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { m } from "motion/react";
import { MotionReveal } from "./motion-reveal";

type Entry = {
  key: string;
  period: string;
  // Akhir periode "sekarang" diterjemahkan lewat messages.
  current?: boolean;
};

// Ordered newest to oldest.
const entries: Entry[] = [
  { key: "pertaminaCurrent", period: "Sep 2026", current: true },
  { key: "pertamina", period: "Aug 2025 - Aug 2026" },
  { key: "lab", period: "2023 - 2025" },
];

export function Experience() {
  const t = useTranslations("experience");

  return (
    <section
      id="experience"
      className="mx-auto max-w-[1120px] scroll-mt-0 px-5 py-10 md:px-8 md:py-14"
    >
      <MotionReveal>
        <Heading level={2}>{t("title")}</Heading>
        <Text as="p" type="body" color="secondary" className="mt-3 max-w-[52ch]">
          {t("lead")}
        </Text>
      </MotionReveal>

      <ol className="mt-12">
        {entries.map((entry, i) => {
          const isLast = i === entries.length - 1;
          return (
            <MotionReveal
              as="li"
              key={entry.key}
              delay={Math.min(i * 0.06, 0.24)}
              className="grid grid-cols-1 gap-2 sm:grid-cols-[9rem_1fr] sm:gap-8"
            >
              <div className="pl-6 sm:pl-0 sm:pt-1.5 sm:text-right">
                <Text type="supporting" color="secondary" hasTabularNumbers>
                  {entry.current
                    ? `${entry.period} - ${t("present")}`
                    : entry.period}
                </Text>
              </div>

              <div
                className={`relative pl-6 sm:pl-7 ${
                  isLast ? "pb-0" : "pb-8"
                }`}
              >
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-[11px] -bottom-[35px] w-px -translate-x-1/2 bg-rule sm:-bottom-[11px]"
                  />
                )}
                {entry.key === "pertaminaCurrent" && (
                  <m.span
                    aria-hidden="true"
                    animate={{ scale: [1, 2.5], opacity: [0.6, 0] }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      ease: "easeOut",
                    }}
                    className="absolute left-0 top-1.5 z-10 size-2.5 -translate-x-1/2 rounded-full bg-accent"
                  />
                )}
                <span
                  className={`absolute left-0 top-1.5 z-10 size-2.5 -translate-x-1/2 rounded-full border-2 border-base ${
                    entry.key === "pertaminaCurrent" ? "bg-accent" : "bg-muted"
                  }`}
                  aria-hidden="true"
                />

                <div className="group">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <Text
                      as="h3"
                      type="label"
                      color="primary"
                      className="transition-colors group-hover:text-accent"
                    >
                      {t(`items.${entry.key}.role`)}
                    </Text>
                  </div>
                  <Text as="p" display="block" type="body" color="secondary" className="mt-1">
                    {t(`items.${entry.key}.org`)}
                  </Text>
                </div>
              </div>
            </MotionReveal>
          );
        })}
      </ol>
    </section>
  );
}
