import { useTranslations } from "next-intl";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { MotionReveal } from "./motion-reveal";
import { NameHighlight } from "./name-highlight";
import { CountUp } from "./count-up";

const HIGHLIGHT_KEYS = ["experience", "programs", "scope"] as const;

export function About() {
  const t = useTranslations("about");

  return (
    <section
      id="about"
      className="relative z-10 mx-auto max-w-[1120px] scroll-mt-0 px-5 py-10 md:px-8 md:py-14"
    >
      <div className="grid gap-10 md:grid-cols-[0.25fr_0.75fr] md:items-start md:gap-16">
        <MotionReveal>
          <Heading level={2}>{t("title")}</Heading>
        </MotionReveal>

        <div>
          <MotionReveal delay={0.08}>
            <Text as="p" type="large" color="primary">
              {t.rich("intro", {
                name: (chunks) => <NameHighlight>{chunks}</NameHighlight>,
              })}
            </Text>
          </MotionReveal>
          <Text as="p" type="body" color="secondary" className="mt-4">
            {t("focus")}
          </Text>

          <dl className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {HIGHLIGHT_KEYS.map((key, i) => (
              <MotionReveal
                key={key}
                delay={0.16 + i * 0.06}
                className="border-t border-rule pt-4"
              >
                <dt>
                  <Text type="large">
                    {key === "scope" ? t(`highlights.${key}.value`) : (
                      <CountUp value={t(`highlights.${key}.value`)} />
                    )}
                  </Text>
                </dt>
                <dd className="mt-1">
                  <Text type="supporting" color="secondary">
                    {t(`highlights.${key}.label`)}
                  </Text>
                </dd>
              </MotionReveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
