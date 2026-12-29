"use client";

import { useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@astryxdesign/core/Button";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { MotionReveal } from "./motion-reveal";
import {
  ProjectDetailDrawer,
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
  Leaflet: (
    <svg {...svgProps}>
      <path d="M12 21s-6.5-5.3-6.5-11a6.5 6.5 0 1 1 13 0c0 5.7-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.3" />
    </svg>
  ),
  Vite: (
    <svg {...svgProps}>
      <path d="M13 3 5.5 13.5h5.5L9.5 21 18.5 10.5H13L13 3Z" />
    </svg>
  ),
  "SEO & JSON-LD": (
    <svg {...svgProps}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.8-3.8" />
    </svg>
  ),
};

const PROJECTS: ProjectItem[] = [
  {
    key: "koshafizikpos",
    year: "2026",
    demo: "https://koshafizikpos.biz.id/",
    accessNote: "privateRepo",
    image: "/projects/koshafizikpos.webp",
    mockupImage: "/projects/koshafizikpos-mockup.webp",
    tags: ["Vue 3", "Vite", "Leaflet", "SEO & JSON-LD"],
  },
  {
    key: "aurora",
    year: "2025",
    browserFrame: true,
    accessNote: "internalSystem",
    image: "/projects/aurora.webp",
    mockupImage: "/projects/aurora-mockup.webp",
    tags: ["Vue 3", "FastAPI", "MediaPipe", "Docker"],
  },
  {
    key: "foodinary",
    year: "2025",
    repo: "https://github.com/foodinary-project",
    demo: "https://foodinary.vercel.app/",
    image: "/projects/foodinary.webp",
    mockupImage: "/projects/foodinary-mockup.webp",
    tags: ["React", "FastAPI", "TensorFlow", "Cloud Run"],
  },
  {
    key: "lab",
    year: "2025",
    browserFrame: true,
    accessNote: "privateRepo",
    image: "/projects/ilmis-sso.webp",
    mockupImage: "/projects/ilmis-sso-mockup.webp",
    tags: ["PHP", "CodeIgniter", "MySQL", "RBAC Architecture"],
  },
  {
    key: "daisy",
    year: "2024",
    repo: "https://github.com/daisy-team",
    demo: "https://daisy-ai-system.vercel.app/",
    image: "/projects/daisy.webp",
    mockupImage: "/projects/daisy-mockup.webp",
    tags: ["Mobile", "TFLite", "FastAPI", "Computer Vision"],
  },
  {
    key: "sitaris",
    year: "2023",
    browserFrame: true,
    repo: "https://github.com/hafizaryan/sistem-informasi-inventaris-laboratorium",
    image: "/projects/sitaris.webp",
    mockupImage: "/projects/sitaris-mockup.webp",
    tags: ["PHP", "CodeIgniter 4", "MySQL"],
  },
];

const CaseStudyIcon = () => (
  <svg
    width={17}
    height={17}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.7}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="shrink-0"
    aria-hidden="true"
  >
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
    <path d="M14 3v5h5" />
    <path d="M9 13h6" />
    <path d="M9 17h4" />
  </svg>
);

const ArrowUpRightIcon = () => (
  <svg
    width={15}
    height={15}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.9}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="shrink-0 transition-transform duration-200 group-hover/action:translate-x-0.5 group-hover/action:-translate-y-0.5"
    aria-hidden="true"
  >
    <path d="M7 17 17 7M9 7h8v8" />
  </svg>
);

const GitHubMarkIcon = () => (
  <svg
    width={17}
    height={17}
    viewBox="0 0 24 24"
    fill="currentColor"
    className="shrink-0"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
    />
  </svg>
);

const LockIcon = () => (
  <svg
    width={14}
    height={14}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="shrink-0"
    aria-hidden="true"
  >
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
  </svg>
);

export function Projects() {
  const t = useTranslations("projects");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="projects-section mx-auto max-w-[1120px] scroll-mt-0 px-5 py-10 md:px-8 md:py-16"
    >
      <MotionReveal>
        <div className="flex flex-col gap-2">
          <Heading level={2}>{t("title")}</Heading>
          <Text as="p" display="block" type="body" color="secondary" className="max-w-[54ch]">
            {t("lead")}
          </Text>
        </div>
      </MotionReveal>

      <div className="project-grid mt-8 md:mt-10">
        {PROJECTS.map((project, index) => (
          <MotionReveal
            key={project.key}
            delay={Math.min(index * 0.05, 0.2)}
            className="h-full"
          >
            <article className="project-card group h-full">
              <button
                type="button"
                onClick={() => setSelected(project)}
                aria-label={`${t(`${project.key}.name`)} — ${t("viewDetails")}`}
                className="project-media-stage"
              >
                <img
                  src={project.mockupImage ?? project.image}
                  alt={t(`${project.key}.name`)}
                  width={1152}
                  height={864}
                  loading="eager"
                  decoding="async"
                  className="project-media-img h-full w-full object-cover"
                />
              </button>

              <div className="project-card-body">
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="group/title block w-fit cursor-pointer text-left"
                >
                  <h3 className="project-card-heading transition-colors group-hover/title:text-muted">
                    {t(`${project.key}.name`)}
                  </h3>
                </button>
                <p className="project-card-desc">
                  {t(`${project.key}.desc`)}
                </p>
              </div>

              <div className="project-action-bar">
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="project-action-link group/action"
                >
                  <CaseStudyIcon />
                  <span>{t("viewDetails")}</span>
                </button>

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-action-link project-action-link--emphasis group/action"
                  >
                    <span>{t("demo")}</span>
                    <ArrowUpRightIcon />
                  </a>
                )}

                {project.repo ? (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-action-link group/action"
                  >
                    <GitHubMarkIcon />
                    <span>{t("repo")}</span>
                  </a>
                ) : (
                  <span className="project-action-muted">
                    <LockIcon />
                    <span>
                      {project.demo
                        ? t("privateRepoShort")
                        : t(project.accessNote ?? "privateRepo")}
                    </span>
                  </span>
                )}
              </div>
            </article>
          </MotionReveal>
        ))}
      </div>

      <div className="mt-10 flex justify-center md:mt-12">
        <Button
          variant="secondary"
          size="md"
          href="https://github.com/hafizaryan?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          label={t("viewMoreGithub")}
          icon={<GitHubMarkIcon />}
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