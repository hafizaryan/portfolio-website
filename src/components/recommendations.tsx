"use client";

import { useLocale, useTranslations } from "next-intl";
import { Card } from "@astryxdesign/core/Card";
import { Carousel } from "@astryxdesign/core/Carousel";
import { Heading } from "@astryxdesign/core/Heading";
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

      <div className="mt-8 md:mt-10">
        <Carousel
          label={t("title")}
          gap={3}
          hasSnap
          hasButtons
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
                  <figcaption className="flex items-center gap-3 border-t border-rule pt-4">
                    <span
                      aria-hidden="true"
                      className="grid size-9 shrink-0 place-items-end justify-items-center overflow-hidden rounded-full bg-surface text-muted"
                    >
                      <svg
                        width="32"
                        height="32"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <circle cx="12" cy="8.5" r="4" />
                        <path d="M4 22c.6-4.2 3.8-7 8-7s7.4 2.8 8 7Z" />
                      </svg>
                    </span>
                    <div className="flex min-w-0 flex-col">
                      <Text type="label" color="primary">
                        {person.name}
                      </Text>
                      <Text type="supporting" color="secondary" hasTabularNumbers>
                        {person.date}
                      </Text>
                    </div>
                  </figcaption>
                </figure>
              </Card>
            </div>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
