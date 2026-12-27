"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Badge } from "@astryxdesign/core/Badge";

const pad2 = (n: number) => String(n).padStart(2, "0");

const svgProps = {
  width: 13,
  height: 13,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "shrink-0",
  "aria-hidden": true,
};

const tagIcons: Record<string, ReactNode> = {
  "Vue 3": (
    <svg {...svgProps}>
      <path d="M2 4h4.5L12 13.5 17.5 4H22L12 21 2 4Z" />
      <path d="M6.5 4 12 13.5 17.5 4" />
    </svg>
  ),
  FastAPI: (
    <svg {...svgProps}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M13 6.5 8.5 13h4l-1.5 4.5 4.5-6.5h-4L13 6.5Z" />
    </svg>
  ),
  MediaPipe: (
    <svg {...svgProps}>
      <circle cx="6" cy="12" r="2.2" />
      <circle cx="18" cy="7" r="2.2" />
      <circle cx="18" cy="17" r="2.2" />
      <path d="m8 11 8-3.2M8 13l8 3.2" />
    </svg>
  ),
  Docker: (
    <svg {...svgProps}>
      <path d="M3 13h14.5c1.5 0 2.7-.5 3.5-1.5-.8-.8-2-1-3-.7-.2-1-.9-1.8-1.8-2.3-.7.8-1 1.9-.7 3H14v-2.5h-2.5V11H9V8.5H6.5V11H4v2Z" />
      <path d="M3.5 13c.2 3.8 2.8 6.5 7.5 6.5 4.4 0 7.5-2.1 9-6.5" />
    </svg>
  ),
  React: (
    <svg {...svgProps}>
      <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
    </svg>
  ),
  TensorFlow: (
    <svg {...svgProps}>
      <path d="M12 3 4 7.5v3.5l5-2.8V21l3-1.7V9.8l3 1.7v3.2l2.5-1.4v-3.2L20 11V7.5L12 3Z" />
    </svg>
  ),
  TFLite: (
    <svg {...svgProps}>
      <path d="M12 3 4 7.5v3.5l5-2.8V21l3-1.7V9.8l3 1.7v3.2l2.5-1.4v-3.2L20 11V7.5L12 3Z" />
    </svg>
  ),
  "Cloud Run": (
    <svg {...svgProps}>
      <path d="M6.5 18h11a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 7.6 8.6 3.5 3.5 0 0 0 6.5 18Z" />
      <path d="m10.5 11.5 3.5 2-3.5 2v-4Z" />
    </svg>
  ),
  PHP: (
    <svg {...svgProps}>
      <ellipse cx="12" cy="12" rx="10" ry="5.5" />
      <path d="M7.5 14v-4h1.5a1 1 0 0 1 0 2H7.5M12 10v4M14 10v4M12 12h2M16.5 14v-4H18a1 1 0 0 1 0 2h-1.5" />
    </svg>
  ),
  CodeIgniter: (
    <svg {...svgProps}>
      <path d="M12.5 3.5c.8 3.2-2.5 4.7-2.5 7.5 0 1.4 1 2.5 2.3 2.5 1.5 0 2.5-1.3 2.2-3 2.3 1.3 3.5 3.3 3.5 5.3a6 6 0 1 1-12 0c0-3.7 3.2-6.2 6.5-12.3Z" />
    </svg>
  ),
  "CodeIgniter 4": (
    <svg {...svgProps}>
      <path d="M12.5 3.5c.8 3.2-2.5 4.7-2.5 7.5 0 1.4 1 2.5 2.3 2.5 1.5 0 2.5-1.3 2.2-3 2.3 1.3 3.5 3.3 3.5 5.3a6 6 0 1 1-12 0c0-3.7 3.2-6.2 6.5-12.3Z" />
    </svg>
  ),
  MySQL: (
    <svg {...svgProps}>
      <ellipse cx="12" cy="6" rx="7.5" ry="3" />
      <path d="M4.5 6v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6" />
      <path d="M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" />
    </svg>
  ),
  "RBAC Architecture": (
    <svg {...svgProps}>
      <path d="M12 3 5 6v5.5c0 4.5 3 7.8 7 9.5 4-1.7 7-5 7-9.5V6l-7-3Z" />
      <path d="m9.5 12 1.8 1.8 3.5-3.6" />
    </svg>
  ),
  Mobile: (
    <svg {...svgProps}>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.2" />
      <path d="M11 18h2" />
    </svg>
  ),
  "Computer Vision": (
    <svg {...svgProps}>
      <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
      <circle cx="12" cy="12" r="2.5" />
    </svg>
  ),
};

type ProjectKey = "foodinary" | "daisy" | "lab" | "aurora" | "sitaris";

type Project = {
  key: ProjectKey;
  repo?: string;
  demo?: string;
  accessNote?: "internalSystem" | "privateRepo";
  image?: string;
  tags: string[];
};

// Ordered newest to oldest.
const projects: Project[] = [
  {
    key: "aurora",
    accessNote: "internalSystem",
    image: "/projects/aurora.webp",
    tags: ["Vue 3", "FastAPI", "MediaPipe", "Docker"],
  },
  {
    key: "foodinary",
    repo: "https://github.com/foodinary-project",
    demo: "https://foodinary.vercel.app/",
    image: "/projects/foodinary.webp",
    tags: ["React", "FastAPI", "TensorFlow", "Cloud Run"],
  },
  {
    key: "lab",
    accessNote: "privateRepo",
    image: "/projects/ilmis-sso.webp",
    tags: ["PHP", "CodeIgniter", "MySQL", "RBAC Architecture"],
  },
  {
    key: "daisy",
    repo: "https://github.com/daisy-team",
    demo: "https://daisy-ai-system.vercel.app/",
    image: "/projects/daisy.webp",
    tags: ["Mobile", "TFLite", "FastAPI", "Computer Vision"],
  },
  {
    key: "sitaris",
    repo: "https://github.com/hafizaryan/sistem-informasi-inventaris-laboratorium",
    image: "/projects/sitaris.webp",
    tags: ["PHP", "CodeIgniter 4", "MySQL"],
  },
];

export function Projects() {
  const t = useTranslations("projects");
  const galleryRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const gallery = galleryRef.current;
    const viewport = gallery?.querySelector<HTMLElement>(".project-viewport");
    const track = gallery?.querySelector<HTMLElement>(".project-track");
    if (!gallery || !viewport || !track) return;
    const cards = Array.from(track.querySelectorAll<HTMLElement>(".project-card"));
    if (!cards.length) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    let active = -1;
    let lastProgress = -1;
    let frame = 0;

    const reportProgress = (ratio: number) => {
      const rounded = Math.round(ratio * 200) / 200;
      if (rounded === lastProgress) return;
      lastProgress = rounded;
      setProgress(rounded);
    };

    const setActive = (next: number) => {
      if (next === active) return;
      active = next;
      setActiveIndex(next);
      cards.forEach((card, i) => card.toggleAttribute("data-active", i === next));
    };

    const updateStack = () => {
      frame = 0;
      if (mobileQuery.matches) return;

      const allowMotion = motionQuery.matches;
      let front = 0;

      cards.forEach((card, i) => {
        const rect = card.getBoundingClientRect();
        const stickyTop = Number.parseFloat(getComputedStyle(card).top) || 88;
        if (rect.top <= stickyTop + 40) front = i;

        if (!allowMotion) {
          card.style.setProperty("--stack-depth", "0");
          return;
        }

        let depth = 0;
        const nextCard = cards[i + 1];
        if (nextCard) {
          const nextTop = nextCard.getBoundingClientRect().top;
          const span = Math.max(1, rect.height * 0.85);
          const cover = Math.max(0, Math.min(1, (rect.bottom - nextTop) / span));
          depth = cover;
          for (let j = i + 2; j < cards.length; j++) {
            const laterTop = cards[j].getBoundingClientRect().top;
            const laterSticky = Number.parseFloat(getComputedStyle(cards[j]).top) || 88;
            if (laterTop <= laterSticky + 40) depth += 0.6;
          }
        }
        card.style.setProperty("--stack-depth", Math.min(3, depth).toFixed(3));
      });

      const clampedFront = Math.min(front, projects.length - 1);
      setActive(front);
      reportProgress(projects.length > 1 ? clampedFront / (projects.length - 1) : 0);
    };

    const scheduleStack = () => {
      if (frame || mobileQuery.matches) return;
      frame = window.requestAnimationFrame(updateStack);
    };

    const trackMobileActive = () => {
      if (!mobileQuery.matches) return;
      const center = viewport.getBoundingClientRect().left + viewport.clientWidth / 2;
      let nearest = 0;
      let best = Infinity;
      cards.forEach((card, i) => {
        card.style.removeProperty("--stack-depth");
        const bounds = card.getBoundingClientRect();
        const distance = Math.abs(bounds.left + bounds.width / 2 - center);
        if (distance < best) {
          best = distance;
          nearest = i;
        }
      });
      setActive(nearest);
      reportProgress(cards.length > 1 ? nearest / (cards.length - 1) : 0);
    };

    const onResize = () => {
      if (mobileQuery.matches) trackMobileActive();
      else updateStack();
    };

    window.addEventListener("scroll", scheduleStack, { passive: true });
    window.addEventListener("resize", onResize);
    motionQuery.addEventListener("change", onResize);
    track.addEventListener("scroll", trackMobileActive, { passive: true });
    onResize();

    return () => {
      window.removeEventListener("scroll", scheduleStack);
      window.removeEventListener("resize", onResize);
      motionQuery.removeEventListener("change", onResize);
      track.removeEventListener("scroll", trackMobileActive);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      id="projects"
      className="projects-section scroll-mt-0 py-10 md:py-20"
    >
      <div ref={galleryRef} className="project-gallery">
        <div className="project-stage">
          <div className="project-header">
            <div className="flex flex-col gap-2">
              <Heading level={2}>{t("title")}</Heading>
              <Text as="p" type="body" color="secondary">
                {t("lead")}
              </Text>
            </div>

            <div className="project-progress" aria-hidden="true">
              <Text type="supporting" color="secondary" hasTabularNumbers>
                {pad2(Math.min(activeIndex, projects.length - 1) + 1)} / {pad2(projects.length)}
              </Text>
              <span className="project-progress-rail">
                <span
                  className="project-progress-fill"
                  style={{ transform: `scaleX(${Math.max(0.0001, progress)})` }}
                />
              </span>
            </div>
          </div>

          <div className="project-viewport">
            <div className="project-track">
              {projects.map((p, i) => (
                <article
                  key={p.key}
                  style={{ "--stack-index": i } as CSSProperties}
                  className={`project-card project-card--${p.key}`}
                >
                  <Card padding={0} width="100%">
                    <div className="project-card-inner">
                      <div className="project-card-content">
                        <div className="project-card-header">
                          <Text type="supporting" color="secondary" hasTabularNumbers>
                            {pad2(i + 1)}
                          </Text>
                          <Heading level={3}>{t(`${p.key}.name`)}</Heading>
                        </div>

                        <div className="project-card-body">
                          <Text as="p" type="body" color="secondary">
                            {t(`${p.key}.desc`)}
                          </Text>
                          <div className="mt-5 flex flex-wrap gap-1.5">
                            {p.tags.map((tag) => (
                              <Badge
                                key={tag}
                                variant="neutral"
                                icon={tagIcons[tag]}
                                label={tag}
                              />
                            ))}
                          </div>
                        </div>

                        <div className="project-card-footer">
                          {p.repo ? (
                            <Button
                              variant="secondary"
                              size="sm"
                              href={p.repo}
                              target="_blank"
                              rel="noopener noreferrer"
                              label={t("repo")}
                              icon={
                                <svg {...svgProps} width={15} height={15}>
                                  <path d="M9 19c-4.5 1.5-4.5-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.3 6.4-1.5 6.4-7a5.4 5.4 0 0 0-1.5-3.8 5 5 0 0 0-.1-3.7s-1.2-.4-3.9 1.5a13.4 13.4 0 0 0-7 0C5.3 1.6 4.1 2 4.1 2a5 5 0 0 0-.1 3.7 5.4 5.4 0 0 0-1.5 3.8c0 5.4 3.3 6.6 6.4 7a3.4 3.4 0 0 0-.9 2.6V22" />
                                </svg>
                              }
                            />
                          ) : (
                            <span className="inline-flex min-h-[32px] items-center gap-2 text-muted">
                              <svg {...svgProps} width={13} height={13}>
                                <rect x="5" y="11" width="14" height="10" rx="2" />
                                <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
                              </svg>
                              <Text type="supporting" color="secondary">
                                {t(p.accessNote ?? "privateRepo")}
                              </Text>
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="project-card-media">
                        {p.image ? (
                          <img
                            src={p.image}
                            alt={t(`${p.key}.name`)}
                            width={1280}
                            height={720}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <i
                            className="fa-regular fa-image text-3xl opacity-50"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    </div>
                  </Card>
                </article>
              ))}
            </div>
            <div className="mt-6 flex justify-center md:mt-8">
              <Button
                variant="secondary"
                size="md"
                href="https://github.com/hafizaryan?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                label={t("viewMoreGithub")}
                icon={
                  <svg {...svgProps} width={15} height={15}>
                    <path d="M9 19c-4.5 1.5-4.5-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.3 6.4-1.5 6.4-7a5.4 5.4 0 0 0-1.5-3.8 5 5 0 0 0-.1-3.7s-1.2-.4-3.9 1.5a13.4 13.4 0 0 0-7 0C5.3 1.6 4.1 2 4.1 2a5 5 0 0 0-.1 3.7 5.4 5.4 0 0 0-1.5 3.8c0 5.4 3.3 6.6 6.4 7a3.4 3.4 0 0 0-.9 2.6V22" />
                  </svg>
                }
                endContent={
                  <svg {...svgProps} width={13} height={13}>
                    <path d="M7 17 17 7M9 7h8v8" />
                  </svg>
                }
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}