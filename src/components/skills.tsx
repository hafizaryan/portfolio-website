"use client";

import { useTranslations } from "next-intl";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Badge } from "@astryxdesign/core/Badge";
import { m, useReducedMotion } from "motion/react";
import { MotionReveal } from "./motion-reveal";

const skillGroups: {
  key: "frontend" | "backend" | "data" | "cloud" | "ai";
  items: { name: string; icon?: string; image?: string }[];
}[] = [
  {
    key: "frontend",
    items: [
      { name: "HTML", icon: "devicon-html5-plain colored" },
      { name: "CSS", icon: "devicon-css3-plain colored" },
      { name: "JavaScript", icon: "devicon-javascript-plain colored" },
      { name: "Vue", icon: "devicon-vuejs-plain colored" },
      { name: "Blazor", icon: "devicon-blazor-original colored" },
      {
        name: "Next.js",
        image: "/skills/nextdotjs.svg",
      },
    ],
  },
  {
    key: "backend",
    items: [
      { name: "C#", icon: "devicon-csharp-plain colored" },
      { name: ".NET", icon: "devicon-dotnetcore-plain colored" },
      { name: "PHP", icon: "devicon-php-plain colored" },
      { name: "Node.js", icon: "devicon-nodejs-plain colored" },
      { name: "Laravel", icon: "devicon-laravel-plain colored" },
      { name: "CodeIgniter", icon: "devicon-codeigniter-plain colored" },
      { name: "Python", icon: "devicon-python-plain colored" },
    ],
  },
  {
    key: "data",
    items: [
      { name: "MySQL", icon: "devicon-mysql-plain colored" },
      { name: "SQL Server", icon: "devicon-microsoftsqlserver-plain colored" },
      { name: "Firebase", icon: "devicon-firebase-plain colored" },
      { name: "MongoDB", icon: "devicon-mongodb-plain colored" },
    ],
  },
  {
    key: "cloud",
    items: [
      { name: "Google Cloud", icon: "devicon-googlecloud-plain colored" },
      { name: "Azure", icon: "devicon-azure-plain colored" },
      {
        name: "Azure DevOps",
        image: "/skills/azuredevops.svg",
      },
      { name: "Docker", icon: "devicon-docker-plain colored" },
      { name: "Postman", icon: "devicon-postman-plain colored" },
      { name: "Jira", icon: "devicon-jira-plain colored" },
      {
        name: "Vercel",
        image: "/skills/vercel.svg",
      },
      { name: "Laragon", image: "/skills/laragon.svg" },
      {
        name: "VS Code",
        image: "/skills/vscode.svg",
      },
      { name: "Git", icon: "devicon-git-plain colored" },
      { name: "SSMS", icon: "devicon-microsoftsqlserver-plain colored" },
      { name: "Visual Studio", icon: "devicon-visualstudio-plain colored" },
    ],
  },
  {
    key: "ai",
    items: [
      { name: "Kiro", image: "/skills/kiro.svg" },
      {
        name: "Claude",
        image: "/skills/claude.svg",
      },
      { name: "Copilot", icon: "fa-brands fa-github text-purple-500" },
      { name: "MCP", icon: "fa-solid fa-plug text-blue-500" },
      {
        name: "Meta Muse",
        image: "/skills/metamuse.png",
      },
      {
        name: "Hermes",
        image:
          "/skills/hermes.svg",
      },
      {
        name: "OpenCode",
        image:
          "/skills/opencode.svg",
      },
      {
        name: "Antigravity",
        image: "/skills/antigravity.svg",
      },
    ],
  },
];

export function Skills() {
  const t = useTranslations("skills");
  const reduceMotion = useReducedMotion();
  const reveal = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.25, ease: [0.23, 1, 0.32, 1] as const },
    },
  };

  return (
    <section
      id="skills"
      className="mx-auto max-w-[1120px] scroll-mt-0 px-5 py-10 md:px-8 md:py-14"
    >
      <MotionReveal>
        <Heading level={2}>{t("title")}</Heading>
      </MotionReveal>

      <div className="mt-10">
        <dl className="space-y-8 md:space-y-10">
          {skillGroups.map((g, groupIndex) => (
            <m.div
              key={g.key}
              initial={reduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    delayChildren: reduceMotion ? 0 : groupIndex * 0.08,
                    staggerChildren: reduceMotion ? 0 : 0.1,
                  },
                },
              }}
              className="grid grid-cols-1 gap-3 sm:grid-cols-[10rem_1fr] sm:gap-8"
            >
              <m.dt variants={reveal} className="pt-0.5">
                <Text type="label" color="primary">
                  {t(`groups.${g.key}`)}
                </Text>
              </m.dt>
              <m.dd
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.05 } },
                }}
                className="flex flex-wrap gap-2"
              >
                {g.items.map((item) => (
                  <m.span key={item.name} variants={reveal} className="inline-flex">
                    <Badge
                      variant="neutral"
                      icon={
                        item.image ? (
                          <img
                            src={item.image}
                            alt=""
                            width="14"
                            height="14"
                            loading="lazy"
                            decoding="async"
                            className="h-3.5 w-3.5 object-contain"
                          />
                        ) : (
                          <i className={`${item.icon} text-sm leading-none`} aria-hidden="true" />
                        )
                      }
                      label={item.name}
                    />
                  </m.span>
                ))}
              </m.dd>
            </m.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
