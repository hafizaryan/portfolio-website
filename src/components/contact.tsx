import { useTranslations } from "next-intl";
import { MotionReveal } from "./motion-reveal";
import { CopyEmail } from "./copy-email";

const EMAIL = "hi@hafizaryan.cv";

export function Contact() {
  const t = useTranslations("contact");

  return (
    <section
      id="contact"
      className="mx-auto max-w-[1120px] scroll-mt-0 px-5 py-12 md:px-8 md:py-16"
    >
      <div className="contact-card rounded-panel p-6 sm:p-8 md:p-12">
        <MotionReveal className="flex flex-col">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
            {t("title")}
          </h2>
          <p className="mt-3 max-w-[46ch] text-muted">{t("lead")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <div className="relative flex max-w-full items-center rounded-control border border-rule">
              <a
                href={`mailto:${EMAIL}`}
                aria-label={EMAIL}
                className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-control py-2 pl-3 pr-10 text-xs transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current sm:pl-4 sm:pr-11 sm:text-sm"
              >
                <i className="fa-solid fa-envelope shrink-0" aria-hidden="true" />
                <span className="min-w-0">
                  hi@<wbr /><span className="whitespace-nowrap">hafizaryan.cv</span>
                </span>
              </a>
              <CopyEmail email={EMAIL} />
            </div>
            <a
              href="https://github.com/hafizaryan"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-control border border-rule px-4 py-2 text-sm transition-colors hover:border-accent hover:text-accent"
            >
              <i className="fa-brands fa-github" aria-hidden="true" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/hafizaryan/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-control border border-rule px-4 py-2 text-sm transition-colors hover:border-accent hover:text-accent"
            >
              <i className="fa-brands fa-linkedin" aria-hidden="true" />
              LinkedIn
            </a>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
