"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Carousel, type CarouselHandle } from "@astryxdesign/core/Carousel";
import { Heading } from "@astryxdesign/core/Heading";
import { Icon } from "@astryxdesign/core/Icon";
import { Text } from "@astryxdesign/core/Text";
import { MotionReveal } from "./motion-reveal";

type Recommender = {
  name: string;
  role: string;
  date: string;
  // Kutip asli dari rekomendasi LinkedIn, dipotong di kalimat yang lengkap.
  quote: string;
};

const RECOMMENDERS: Recommender[] = [
  {
    name: "Novrian Pratama",
    role: "Sales Digital Business Application Intern at PT. Amerta Indah Otsuka",
    date: "Mar 2026",
    quote:
      "Throughout the project, Hafiz demonstrated strong leadership, technical expertise, and a great sense of responsibility in guiding the team toward our goals.",
  },
  {
    name: "Dani Harmade",
    role: "Software Development",
    date: "Jul 2025",
    quote:
      "In DAISY, Hafiz served as both the Team Lead and a Cloud Computing Engineer, where he successfully coordinated a multidisciplinary team and managed the system's cloud infrastructure and deployment.",
  },
  {
    name: "Muhammad Jazman",
    role: "Lecturer | Head of ICT Centre",
    date: "May 2025",
    quote:
      "I had the privilege of teaching Hafiz in my Business Modeling course and also served as the second examiner for his undergraduate thesis.",
  },
];

export function Recommendations() {
  const t = useTranslations("recommendations");
  const locale = useLocale();
  const carouselRef = useRef<CarouselHandle>(null);
  const carouselRootRef = useRef<HTMLDivElement>(null);
  const startButtonRef = useRef<HTMLButtonElement>(null);
  const endButtonRef = useRef<HTMLButtonElement>(null);
  const focusedNavRef = useRef<"start" | "end" | null>(null);
  const prevCanScrollRef = useRef<{ start: boolean; end: boolean } | null>(null);
  const [canScrollStart, setCanScrollStart] = useState(false);
  const [canScrollEnd, setCanScrollEnd] = useState(false);

  useEffect(() => {
    const scroller = carouselRootRef.current?.querySelector<HTMLElement>(
      ".astryx-carousel-scroller",
    );
    if (!scroller) return;

    const measure = () => {
      const tolerance = 1;
      const offset = Math.abs(scroller.scrollLeft);
      const maxScroll = scroller.scrollWidth - scroller.clientWidth;
      setCanScrollStart(offset > tolerance);
      setCanScrollEnd(offset < maxScroll - tolerance);
    };

    measure();
    scroller.addEventListener("scroll", measure, { passive: true });
    const observer = new ResizeObserver(measure);
    observer.observe(scroller);
    for (const child of scroller.children) {
      observer.observe(child);
    }

    return () => {
      scroller.removeEventListener("scroll", measure);
      observer.disconnect();
    };
  }, []);

  // Preserve keyboard focus hand-off when a focused edge button disables.
  useEffect(() => {
    const previous = prevCanScrollRef.current;
    prevCanScrollRef.current = { start: canScrollStart, end: canScrollEnd };
    const side = focusedNavRef.current;
    if (previous == null || side == null) return;

    const wasEnabled = side === "start" ? previous.start : previous.end;
    const isEnabled = side === "start" ? canScrollStart : canScrollEnd;
    if (!wasEnabled || isEnabled) return;

    const pressed =
      side === "start" ? startButtonRef.current : endButtonRef.current;
    if (pressed == null) return;

    const active = pressed.ownerDocument.activeElement;
    if (active !== pressed && active !== pressed.ownerDocument.body) return;

    const receiver = carouselRootRef.current?.querySelector<HTMLElement>(
      ".astryx-carousel-scroller",
    );
    if (receiver == null) return;

    focusedNavRef.current = null;
    receiver.focus({ preventScroll: true });
  }, [canScrollStart, canScrollEnd]);

  return (
    <section
      id="recommendations"
      className="mx-auto max-w-[1120px] scroll-mt-0 px-5 py-12 md:px-8 md:py-16"
    >
      <MotionReveal>
        <div className="flex flex-col gap-2">
          <Heading level={2}>{t("title")}</Heading>
          <Text as="p" type="body" color="secondary" className="max-w-[52ch]">
            {t("lead")}
          </Text>
        </div>
      </MotionReveal>

      <div className="relative mt-8 md:mt-10">
        <Carousel
          ref={carouselRootRef}
          handleRef={carouselRef}
          label={t("title")}
          gap={3}
          hasSnap
          hasButtons={false}
          hasEdgeFade
        >
          {RECOMMENDERS.map((person) => (
            <div
              key={person.name}
              className="flex w-[84vw] max-w-[360px] shrink-0 self-stretch md:w-[400px] md:max-w-none"
            >
              <Card padding={5} width="100%" height="100%">
                <figure className="flex h-full flex-col justify-between gap-6">
                  <blockquote
                    lang={locale === "en" ? undefined : "en"}
                    className="m-0"
                  >
                    <Text as="p" type="body" color="primary">
                      &ldquo;{person.quote}&rdquo;
                    </Text>
                  </blockquote>
                  <figcaption className="flex flex-col border-t border-rule pt-4">
                    <Text type="label" color="primary">
                      {person.name}
                    </Text>
                    <Text type="supporting" color="secondary" hasTabularNumbers>
                      {person.date}
                    </Text>
                  </figcaption>
                </figure>
              </Card>
            </div>
          ))}
        </Carousel>

        {/* Render arrows in normal DOM stacking order so fixed/sticky navbars stay above them. */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-between">
          <div
            inert={!canScrollStart || undefined}
            className={
              "recommendations-carousel-pill recommendations-carousel-pill-start " +
              (canScrollStart
                ? "pointer-events-auto opacity-100"
                : "pointer-events-none opacity-0")
            }
          >
            <Button
              ref={startButtonRef}
              icon={<Icon icon="chevronLeft" size="xsm" />}
              label={t("scrollLeft")}
              variant="ghost"
              size="sm"
              isIconOnly
              isDisabled={!canScrollStart}
              onFocus={() => {
                focusedNavRef.current = "start";
              }}
              onBlur={(event) => {
                if (event.currentTarget.getAttribute("aria-disabled") !== "true") {
                  focusedNavRef.current = null;
                }
              }}
              onClick={() => carouselRef.current?.scrollPrev()}
            />
          </div>
          <div
            inert={!canScrollEnd || undefined}
            className={
              "recommendations-carousel-pill recommendations-carousel-pill-end " +
              (canScrollEnd
                ? "pointer-events-auto opacity-100"
                : "pointer-events-none opacity-0")
            }
          >
            <Button
              ref={endButtonRef}
              icon={<Icon icon="chevronRight" size="xsm" />}
              label={t("scrollRight")}
              variant="ghost"
              size="sm"
              isIconOnly
              isDisabled={!canScrollEnd}
              onFocus={() => {
                focusedNavRef.current = "end";
              }}
              onBlur={(event) => {
                if (event.currentTarget.getAttribute("aria-disabled") !== "true") {
                  focusedNavRef.current = null;
                }
              }}
              onClick={() => carouselRef.current?.scrollNext()}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
