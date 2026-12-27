"use client";

import { useLocale, useTranslations } from "next-intl";
import { Button } from "@astryxdesign/core/Button";
import { localePath } from "@/i18n/paths";
import { routing } from "@/i18n/routing";

export function LocaleSwitch() {
  const locale = useLocale();
  const t = useTranslations("nav");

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
            onClick={() => {
              if (!active) window.location.replace(localePath(l) + window.location.hash);
            }}
          />
        );
      })}
    </div>
  );
}
