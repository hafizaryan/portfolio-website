"use client";

import { useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Heading } from "@astryxdesign/core/Heading";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@astryxdesign/core/SegmentedControl";
import { Text } from "@astryxdesign/core/Text";
import { MotionReveal } from "./motion-reveal";
import {
  ProjectDetailDrawer,
  type ProjectCategory,
  type ProjectItem,
} from "./project-detail-drawer";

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

// Ordered to spotlight flagship visual & live-demo work first.
const PROJECTS: ProjectItem[] = [
  {
    key: "aurora",
    category: "ai",
    year: "2025",
    featured: true,
    browserFrame: true,
    accessNote: "internalSystem",
    image: "/projects/aurora.webp",
    tags: ["Vue 3", "FastAPI", "MediaPipe", "Docker"],
  },
  {
    key: "foodinary",
    category: "ai",
    year: "2025",
    repo: "https://github.com/foodinary-project",
    demo: "https://foodinary.vercel.app/",
    image: "/projects/foodinary.webp",
    tags: ["React", "FastAPI", "TensorFlow", "Cloud Run"],
  },
  {
    key: "daisy",
    category: "ai",
    year: "2024",
    repo: "https://github.com/daisy-team",
    demo: "https://daisy-ai-system.vercel.app/",
    image: "/projects/daisy.webp",
    tags: ["Mobile", "TFLite", "FastAPI", "Computer Vision"],
  },
  {
    key: "lab",
    category: "web",
    year: "2025",
    browserFrame: true,
    accessNote: "privateRepo",
    image: "/projects/ilmis-sso.webp",
    tags: ["PHP", "CodeIgniter", "MySQL", "RBAC Architecture"],
  },
  {
    key: "sitaris",
    category: "web",
    year: "2023",
    browserFrame: true,
    repo: "https://github.com/hafizaryan/sistem-informasi-inventaris-laboratorium",
    image: "/projects/sitaris.webp",
    tags: ["PHP", "CodeIgniter 4", "MySQL"],
  },
];

type FilterValue = "all" | ProjectCategory;

const ArrowUpRightIcon = () => (
  <svg {...svgProps} width={14} height={14}>
    <path d="M7 17 17 7M9 7h8v8" />
  </svg>
);

const GitHubIcon = () => (
  <svg {...svgProps} width={15} height={15}>
    <path d="M9 19c-4.5 1.5-4.5-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.3 6.4-1.5 6.4-7a5.4 5.4 0 0 0-1.5-3.8 5 5 0 0 0-.1-3.7s-1.2-.4-3.9 1.5a13.4 13.4 0 0 0-7 0C5.3 1.6 4.1 2 4.1 2a5 5 0 0 0-.1 3.7 5.4 5.4 0 0 0-1.5 3.8c0 5.4 3.3 6.6 6.4 7a3.4 3.4 0 0 0-.9 2.6V22" />
  </svg>
);

export function Projects() {
  const t = useTranslations("projects");
  const [filter, setFilter] = useState<FilterValue>("all");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  return (
    <section
      id="projects"
      className="projects-section mx-auto max-w-[1120px] scroll-mt-0 px-5 py-10 md:px-8 md:py-16"
    >
      <MotionReveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-2">
          <Heading level={2}>{t("title")}</Heading>
          <Text as="p" type="body" color="secondary" className="max-w-[54ch]">
            {t("lead")}
          </Text>
        </div>

        <SegmentedControl
          value={filter}
          onChange={(next) => setFilter(next as FilterValue)}
          label={t("filterLabel")}
          size="sm"
        >
          <SegmentedControlItem value="all" label={t("filters.all")} />
          <SegmentedControlItem value="ai" label={t("filters.ai")} />
          <SegmentedControlItem value="web" label={t("filters.web")} />
        </SegmentedControl>
      </MotionReveal>

      <div className="project-grid mt-8 md:mt-10">
        {visibleProjects.map((project, index) => {
          const isFeatured = Boolean(project.featured && filter === "all");
          const highlights = t.raw(`${project.key}.highlights`) as string[];

          return (
            <MotionReveal
              key={project.key}
              delay={Math.min(index * 0.05, 0.2)}
              className={isFeatured ? "project-grid-featured" : ""}
            >
              <article
                className={`project-card group h-full ${
                  isFeatured ? "project-card--featured" : ""
                }`}
              >
                <Card padding={0} width="100%" className="h-full">
                  <div
                    className={`project-card-shell ${
                      isFeatured ? "project-card-shell--featured" : ""
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      aria-label={`${t(`${project.key}.name`)} — ${t("viewDetails")}`}
                      className={`project-media-trigger ${
                        project.browserFrame ? "project-media-frame--browser" : ""
                      }`}
                    >
                      {project.browserFrame && (
                        <div className="project-browser-bar" aria-hidden="true">
                          <span className="project-browser-dot" />
                          <span className="project-browser-dot" />
                          <span className="project-browser-dot" />
                        </div>
                      )}
                      <div className="project-media-viewport">
                        {project.image ? (
                          <img
                            src={project.image}
                            alt={t(`${project.key}.name`)}
                            width={1280}
                            height={720}
                            loading="eager"
                            decoding="async"
                            className="project-media-img h-full w-full object-cover"
                          />
                        ) : (
                          <i
                            className="fa-regular fa-image text-3xl opacity-50"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    </button>

                    <div className="project-card-content">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          {isFeatured && (
                            <span className="inline-flex items-center rounded-full bg-ink px-2.5 py-0.5 text-[11px] font-medium tracking-[0.02em] text-ink-invert">
                              {t("featured")}
                            </span>
                          )}
                          <Text type="supporting" color="secondary">
                            {t(`${project.key}.category`)}
                          </Text>
                        </div>
                        <Text
                          type="supporting"
                          color="secondary"
                          hasTabularNumbers
                        >
                          {project.year}
                        </Text>
                      </div>

                      <div className="mt-3 flex flex-col gap-2">
                        <button
                          type="button"
                          onClick={() => setSelected(project)}
                          className="group/title block w-fit cursor-pointer text-left"
                        >
                          <Heading
                            level={3}
                            className="transition-colors group-hover/title:text-muted"
                          >
                            {t(`${project.key}.name`)}
                          </Heading>
                        </button>
                        <Text
                          as="p"
                          display="block"
                          type="body"
                          color="secondary"
                        >
                          {t(`${project.key}.desc`)}
                        </Text>
                      </div>

                      {isFeatured && highlights.length > 0 && (
                        <ul className="mt-4 flex flex-col gap-1.5 border-l-2 border-rule pl-3.5">
                          {highlights.slice(0, 2).map((point) => (
                            <li key={point}>
                              <Text type="supporting" color="secondary">
                                {point}
                              </Text>
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="neutral"
                            icon={tagIcons[tag]}
                            label={tag}
                          />
                        ))}
                      </div>

                      <div className="project-card-footer mt-5 flex flex-wrap items-center justify-between gap-2 pt-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <Button
                            variant={project.demo ? "secondary" : "primary"}
                            size="sm"
                            onClick={() => setSelected(project)}
                            label={t("viewDetails")}
                            icon={<ArrowUpRightIcon />}
                          />
                          {project.demo && (
                            <Button
                              variant="primary"
                              size="sm"
                              href={project.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                              label={t("demo")}
                              icon={<ArrowUpRightIcon />}
                            />
                          )}
                          {project.repo && (
                            <Button
                              variant="ghost"
                              size="sm"
                              href={project.repo}
                              target="_blank"
                              rel="noopener noreferrer"
                              label={t("repo")}
                              icon={<GitHubIcon />}
                            />
                          )}
                        </div>

                        {!project.repo && !project.demo && (
                          <span className="inline-flex items-center gap-1.5 text-muted">
                            <svg {...svgProps} width={12} height={12}>
                              <rect x="5" y="11" width="14" height="10" rx="2" />
                              <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
                            </svg>
                            <Text type="supporting" color="secondary">
                              {t(project.accessNote ?? "privateRepo")}
                            </Text>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              </article>
            </MotionReveal>
          );
        })}
      </div>

      <div className="mt-8 flex justify-center md:mt-10">
        <Button
          variant="secondary"
          size="md"
          href="https://github.com/hafizaryan?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          label={t("viewMoreGithub")}
          icon={<GitHubIcon />}
        />
      </div>

      <ProjectDetailDrawer
        project={selected}
        onClose={() => setSelected(null)}
        tagIcons={tagIcons}
      />
    </section>
  );
}