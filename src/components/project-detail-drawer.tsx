"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { Drawer, DrawerHeader } from "@astryxdesign/core/Drawer";
import { Layout, LayoutContent, LayoutFooter } from "@astryxdesign/core/Layout";
import { Text } from "@astryxdesign/core/Text";

export type ProjectKey =
  | "koshafizikpos"
  | "aurora"
  | "foodinary"
  | "daisy"
  | "lab"
  | "sitaris";

export type ProjectItem = {
  key: ProjectKey;
  year: string;
  browserFrame?: boolean;
  repo?: string;
  demo?: string;
  accessNote?: "internalSystem" | "privateRepo";
  image?: string;
  mockupImage?: string;
  tags: string[];
};

const iconProps = {
  width: 15,
  height: 15,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "shrink-0",
  "aria-hidden": true,
};

type ProjectDetailDrawerProps = {
  project: ProjectItem | null;
  onClose: () => void;
  tagIcons: Record<string, ReactNode>;
};

/**
 * Interactive case study inspector for a selected project.
 * Built on Astryx's native `<dialog>` Drawer with focus trap and Escape dismissal.
 */
export function ProjectDetailDrawer({
  project,
  onClose,
  tagIcons,
}: ProjectDetailDrawerProps) {
  const t = useTranslations("projects");

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) onClose();
  };

  const accessLabel = project
    ? project.demo && project.repo
      ? t("drawer.accessLive")
      : project.demo
        ? t("drawer.accessLivePrivate")
        : project.repo
          ? t("drawer.accessPublic")
          : t(project.accessNote ?? "privateRepo")
    : "";

  const highlights = project
    ? (t.raw(`${project.key}.highlights`) as string[])
    : [];

  return (
    <Drawer
      isOpen={project !== null}
      onOpenChange={handleOpenChange}
      width={560}
      label={project ? t(`${project.key}.name`) : t("viewDetails")}
    >
      {project && (
        <Layout
          header={
            <DrawerHeader
              title={t(`${project.key}.name`)}
              subtitle={t(`${project.key}.category`)}
              onOpenChange={handleOpenChange}
              hasDivider
            />
          }
          content={
            <LayoutContent>
              <div className="flex flex-col gap-6 py-2">
                {project.image && (
                  <div
                    className={`project-media-frame ${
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
                      <img
                        src={project.image}
                        alt={t(`${project.key}.name`)}
                        width={1280}
                        height={720}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                )}

                <Text as="p" type="body" color="primary">
                  {t(`${project.key}.desc`)}
                </Text>

                <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-y border-rule py-4">
                  <div>
                    <dt>
                      <Text type="supporting" color="secondary">
                        {t("drawer.role")}
                      </Text>
                    </dt>
                    <dd className="mt-0.5">
                      <Text type="label" color="primary">
                        {t(`${project.key}.role`)}
                      </Text>
                    </dd>
                  </div>
                  <div>
                    <dt>
                      <Text type="supporting" color="secondary">
                        {t("drawer.year")}
                      </Text>
                    </dt>
                    <dd className="mt-0.5">
                      <Text type="label" color="primary" hasTabularNumbers>
                        {project.year}
                      </Text>
                    </dd>
                  </div>
                  <div>
                    <dt>
                      <Text type="supporting" color="secondary">
                        {t("drawer.context")}
                      </Text>
                    </dt>
                    <dd className="mt-0.5">
                      <Text type="label" color="primary">
                        {t(`${project.key}.context`)}
                      </Text>
                    </dd>
                  </div>
                  <div>
                    <dt>
                      <Text type="supporting" color="secondary">
                        {t("drawer.access")}
                      </Text>
                    </dt>
                    <dd className="mt-0.5">
                      <Text type="label" color="primary">
                        {accessLabel}
                      </Text>
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-col gap-2">
                  <Text as="h3" type="label" color="primary">
                    {t("drawer.problemTitle")}
                  </Text>
                  <Text as="p" type="body" color="secondary">
                    {t(`${project.key}.problem`)}
                  </Text>
                </div>

                <div className="flex flex-col gap-2.5">
                  <Text as="h3" type="label" color="primary">
                    {t("drawer.highlightsTitle")}
                  </Text>
                  <ul className="flex flex-col gap-2">
                    {highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-ink/70"
                          aria-hidden="true"
                        />
                        <Text as="span" type="body" color="secondary">
                          {item}
                        </Text>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-2.5">
                  <Text as="h3" type="label" color="primary">
                    {t("drawer.techStack")}
                  </Text>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="neutral"
                        icon={tagIcons[tag]}
                        label={tag}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </LayoutContent>
          }
          footer={
            <LayoutFooter hasDivider>
              <div className="flex flex-wrap items-center gap-2.5">
                {project.demo && (
                  <Button
                    variant="primary"
                    size="sm"
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    label={t("demo")}
                    icon={
                      <svg {...iconProps}>
                        <path d="M7 17 17 7M9 7h8v8" />
                      </svg>
                    }
                  />
                )}
                {project.repo && (
                  <Button
                    variant={project.demo ? "secondary" : "primary"}
                    size="sm"
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    label={t("repo")}
                    icon={
                      <svg {...iconProps}>
                        <path d="M9 19c-4.5 1.5-4.5-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.3 6.4-1.5 6.4-7a5.4 5.4 0 0 0-1.5-3.8 5 5 0 0 0-.1-3.7s-1.2-.4-3.9 1.5a13.4 13.4 0 0 0-7 0C5.3 1.6 4.1 2 4.1 2a5 5 0 0 0-.1 3.7 5.4 5.4 0 0 0-1.5 3.8c0 5.4 3.3 6.6 6.4 7a3.4 3.4 0 0 0-.9 2.6V22" />
                      </svg>
                    }
                  />
                )}
                {!project.repo && project.demo && (
                  <div className="flex items-center gap-1.5 text-muted">
                    <svg {...iconProps} width={14} height={14}>
                      <rect x="5" y="11" width="14" height="10" rx="2" />
                      <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
                    </svg>
                    <Text type="supporting" color="secondary">
                      {t(project.accessNote ?? "privateRepo")}
                    </Text>
                  </div>
                )}
                {!project.demo && !project.repo && (
                  <div className="flex items-center gap-2 text-muted">
                    <svg {...iconProps} width={14} height={14}>
                      <rect x="5" y="11" width="14" height="10" rx="2" />
                      <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
                    </svg>
                    <Text type="supporting" color="secondary">
                      {t("drawer.privateNote")}
                    </Text>
                  </div>
                )}
              </div>
            </LayoutFooter>
          }
        />
      )}
    </Drawer>
  );
}
