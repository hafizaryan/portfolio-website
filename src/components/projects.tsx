"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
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

  useEffect(() => {
    const gallery = galleryRef.current;
    const viewport = gallery?.querySelector<HTMLElement>(".project-viewport");
    const track = gallery?.querySelector<HTMLElement>(".project-track");
    if (!gallery || !viewport || !track) return;
    const cards = Array.from(track.querySelectorAll<HTMLElement>(".project-card"));
    if (!cards.length) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    let stickyTops: number[] = [];
    let cardHeights: number[] = [];
    const lastDepths = cards.map(() => "");

    const readLayout = () => {
      stickyTops = cards.map(
        (card) => Number.parseFloat(getComputedStyle(card).top) || 88,
      );
      // offsetHeight is unaffected by CSS transform: scale(), preventing
      // getBoundingClientRect() height/bottom feedback oscillation.
      cardHeights = cards.map((card) => card.offsetHeight || 400);
    };

    const updateStack = () => {
      if (mobileQuery.matches) return;

      const allowMotion = motionQuery.matches;
      if (!allowMotion) {
        cards.forEach((card, i) => {
          if (lastDepths[i] !== "0") {
            lastDepths[i] = "0";
            card.style.setProperty("--stack-depth", "0");
          }
        });
        return;
      }

      // Skip work when the gallery is far outside the viewport.
      const galleryRect = gallery.getBoundingClientRect();
      if (galleryRect.bottom < -200 || galleryRect.top > window.innerHeight + 200) {
        return;
      }

      // Batch all top reads (immune to scale because transform-origin is top).
      const tops = cards.map((card) => card.getBoundingClientRect().top);
      const depths = cards.map((_, i) => {
        const nextTop = tops[i + 1];
        if (nextTop === undefined) return 0;

        const height = cardHeights[i] || 400;
        const unscaledBottom = tops[i] + height;
        const span = Math.max(1, height * 0.85);
        let depth = Math.max(0, Math.min(1, (unscaledBottom - nextTop) / span));

        // Continuous ramp for deeper cards (avoids abrupt step jumps).
        for (let j = i + 2; j < cards.length; j++) {
          const laterSpan = Math.max(1, (cardHeights[j] || 400) * 0.85);
          const laterSticky = stickyTops[j] ?? 88;
          const laterProgress = Math.max(
            0,
            Math.min(1, (laterSticky + laterSpan - tops[j]) / laterSpan),
          );
          depth += laterProgress * 0.6;
        }

        return Math.min(3, depth);
      });

      cards.forEach((card, i) => {
        const next = depths[i].toFixed(3);
        if (lastDepths[i] !== next) {
          lastDepths[i] = next;
          card.style.setProperty("--stack-depth", next);
        }
      });
    };

    const clearMobileStack = () => {
      if (!mobileQuery.matches) return;
      cards.forEach((card, i) => {
        lastDepths[i] = "";
        card.style.removeProperty("--stack-depth");
      });
    };

    const onResize = () => {
      if (mobileQuery.matches) {
        clearMobileStack();
      } else {
        readLayout();
        updateStack();
      }
    };

    window.addEventListener("scroll", updateStack, { passive: true });
    window.addEventListener("resize", onResize);
    motionQuery.addEventListener("change", onResize);
    onResize();

    return () => {
      window.removeEventListener("scroll", updateStack);
      window.removeEventListener("resize", onResize);
      motionQuery.removeEventListener("change", onResize);
    };
  }, []);

  return (
    <section
      id="projects"
      className="projects-section scroll-mt-0 pt-10 pb-6 md:pt-16 md:pb-8"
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
                            loading="eager"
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