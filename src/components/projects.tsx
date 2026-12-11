"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";

type ProjectKey = "foodinary" | "daisy" | "lab" | "aurora" | "sitaris";

type Project = {
  key: ProjectKey;
  repo?: string;
  demo?: string;
  image?: string;
  tags: string[];
};

// Ordered newest to oldest.
const projects: Project[] = [
  {
    // Repo privat & demo sistem internal: tanpa tombol Repo/Demo.
    key: "aurora",
    image: "/projects/aurora.png",
    tags: ["Vue 3", "FastAPI", "MediaPipe", "Docker"],
  },
  {
    key: "foodinary",
    repo: "https://github.com/foodinary-project",
    demo: "https://foodinary.vercel.app/",
    image: "/projects/foodinary.jpg",
    tags: ["React", "FastAPI", "TensorFlow", "Cloud Run"],
  },
  {
    // Repo privat: tanpa tombol Repo/Demo.
    key: "lab",
    image: "/projects/ilmis-sso.png",
    tags: ["PHP", "CodeIgniter", "MySQL", "RBAC Architecture"],
  },
  {
    key: "daisy",
    repo: "https://github.com/daisy-team",
    demo: "https://daisy-ai-system.vercel.app/",
    image: "/projects/daisy.jpg",
    tags: ["Mobile", "TFLite", "FastAPI", "Computer Vision"],
  },
  {
    // Repo privat: tanpa tombol Repo/Demo.
    key: "sitaris",
    image: "/projects/sitaris.jpg",
    tags: ["PHP", "CodeIgniter 4", "MySQL"],
  },
];

export function Projects() {
  const t = useTranslations("projects");
  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const gallery = galleryRef.current;
    const stage = gallery?.querySelector<HTMLElement>(".project-stage");
    const viewport = gallery?.querySelector<HTMLElement>(".project-viewport");
    const track = gallery?.querySelector<HTMLElement>(".project-track");
    if (!gallery || !stage || !viewport || !track) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    let travel = 0;
    let stickyTop = 0;
    let frame = 0;
    let offset = 0;
    let previousTime = 0;

    const scrollOffset = () =>
      Math.max(0, Math.min(travel, stickyTop - gallery.getBoundingClientRect().top));

    const render = (position: number) => {
      offset = position;
      track.style.transform = `translateX(${-offset}px)`;
      gallery.style.setProperty("--project-progress", String(offset / travel));
    };

    const update = (time: number) => {
      frame = 0;
      if (!travel) return;
      const target = scrollOffset();
      // Ease toward the scroll position at the same rate across refresh rates.
      const remaining = target - offset;
      const elapsed = Math.max(0, time - previousTime);
      previousTime = time;
      if (Math.abs(remaining) < 0.5) {
        render(target);
        return;
      }
      render(offset + remaining * (1 - Math.exp(-elapsed / 65)));
      frame = window.requestAnimationFrame(update);
    };

    const measure = () => {
      gallery.toggleAttribute("data-horizontal", motionQuery.matches);
      stickyTop = Number.parseFloat(getComputedStyle(stage).top);
      const bottomClearance = mobileQuery.matches ? 80 : 16;
      const fits = stickyTop + stage.offsetHeight + bottomClearance <= window.innerHeight;
      gallery.toggleAttribute("data-horizontal", motionQuery.matches && fits);
      travel = motionQuery.matches && fits
        ? Math.max(0, track.scrollWidth - viewport.clientWidth)
        : 0;
      gallery.style.setProperty("--project-travel", `${travel}px`);
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      if (travel) {
        render(scrollOffset());
      } else {
        offset = 0;
        track.style.removeProperty("transform");
        gallery.style.removeProperty("--project-progress");
      }
    };

    const scheduleUpdate = () => {
      if (frame || !travel) return;
      previousTime = performance.now();
      frame = window.requestAnimationFrame(update);
    };

    const revealFocusedCard = (event: FocusEvent) => {
      if (!travel || !(event.target instanceof HTMLElement) || !event.target.matches(":focus-visible")) return;
      const card = event.target.closest<HTMLElement>(".project-card");
      if (!card) return;
      const bounds = viewport.getBoundingClientRect();
      const target = event.target.getBoundingClientRect();
      if (target.left >= bounds.left && target.right <= bounds.right) return;
      const offset = Math.min(travel, card.offsetLeft);
      window.scrollTo({
        top: window.scrollY + gallery.getBoundingClientRect().top - stickyTop + offset,
        behavior: "instant",
      });
      render(offset);
    };

    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(track);
    motionQuery.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    gallery.addEventListener("focusin", revealFocusedCard);
    measure();

    return () => {
      observer.disconnect();
      motionQuery.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", scheduleUpdate);
      gallery.removeEventListener("focusin", revealFocusedCard);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      id="projects"
      className="projects-section scroll-mt-0 py-12 md:py-20"
    >
      <div ref={galleryRef} className="project-gallery">
        <div className="project-stage">
          <div className="project-header">
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              {t("title")}
            </h2>
            <p className="mt-4 max-w-[44ch] text-muted">{t("lead")}</p>
          </div>

          <div className="project-viewport">
            <div className="project-track">
              {projects.map((p) => (
                <article
                  key={p.key}
                  className={`project-card project-card--${p.key}`}
                >
                  <div className="project-card-inner">
                    <div className="project-card-content">
                      <div className="project-card-header">
                        <h3 className="project-card-title">{t(`${p.key}.name`)}</h3>
                        {(p.repo || p.demo) && (
                          <div className="flex shrink-0 flex-wrap gap-2">
                            {p.repo && (
                              <a
                                href={p.repo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="project-card-action inline-flex min-h-[44px] items-center rounded-control border border-rule bg-base px-3.5 py-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
                              >
                                <i
                                  className="fa-brands fa-github mr-2"
                                  aria-hidden="true"
                                />
                                {t("repo")}
                              </a>
                            )}
                            {p.demo && (
                              <a
                                href={p.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="project-card-action inline-flex min-h-[44px] items-center rounded-control border border-rule bg-base px-3.5 py-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
                              >
                                <i
                                  className="fa-solid fa-globe mr-2"
                                  aria-hidden="true"
                                />
                                {t("demo")}
                              </a>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="project-card-body">
                        <p className="max-w-[54ch] text-sm leading-6 text-muted md:text-[1rem] md:leading-7">
                          {t(`${p.key}.desc`)}
                        </p>
                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {p.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-tag border border-rule bg-base px-2 py-0.5 font-mono text-[11px] text-muted"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="project-card-media">
                      {p.image ? (
                        <img
                          src={p.image}
                          alt={t(`${p.key}.name`)}
                          width={1280}
                          height={720}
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
                </article>
              ))}
            </div>
          </div>
          <div className="project-progress" aria-hidden="true">
            <span />
          </div>
        </div>
      </div>
    </section>
  );
}
