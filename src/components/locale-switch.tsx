"use client";

import { useLocale, useTranslations } from "next-intl";
import { Button } from "@astryxdesign/core/Button";
import { localePath } from "@/i18n/paths";
import { routing } from "@/i18n/routing";

type LocaleSwitchProps = {
  tone?: "dark" | "light";
};

export function LocaleSwitch({ tone = "dark" }: LocaleSwitchProps) {
  const locale = useLocale();
  const t = useTranslations("nav");

  if (tone === "light") {
    return (
      <div
        role="group"
        aria-label={t("language")}
        className="flex items-center gap-0.5"
      >
        {routing.locales.map((l, index) => {
          const active = locale === l;
          return (
            <div key={l} className="flex items-center gap-0.5">
              {index > 0 && (
                <span aria-hidden="true" className="text-xs text-ink/25 select-none">
                  /
                </span>
              )}
              <Button
                variant="ghost"
                size="sm"
                label={l.toUpperCase()}
                aria-pressed={active}
                className={
                  "relative !min-w-[36px] !px-2 text-xs tracking-[0.08em] " +
                  (active
                    ? "!font-semibold !text-ink after:absolute after:inset-x-2 after:bottom-2 after:h-[1.5px] after:bg-ink"
                    : "!font-medium !text-muted")
                }
                onClick={() => {
                  if (!active) window.location.replace(localePath(l) + window.location.hash);
                }}
              />
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label={t("language")}
      className="flex items-center gap-0.5 rounded-[var(--radius-element)] border border-white/10 bg-white/[0.06] p-0.5"
    >
      {routing.locales.map((l) => {
        const active = locale === l;
        return (
          <Button
            key={l}
            variant={active ? "secondary" : "ghost"}
            size="sm"
            label={l.toUpperCase()}
            aria-pressed={active}
            onClick={() => {
              if (!active) window.location.replace(localePath(l) + window.location.hash);
            }}
          />
        );
      })}
    </div>
  );
}
