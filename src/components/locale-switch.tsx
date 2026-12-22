"use client";

import { useLocale, useTranslations } from "next-intl";
import { localePath } from "@/i18n/paths";
import { routing } from "@/i18n/routing";

export function LocaleSwitch() {
  const locale = useLocale();
  const t = useTranslations("nav");

  return (
    <div
      role="group"
      aria-label={t("language")}
      className="flex items-center gap-0.5 rounded-inset border border-ink/10 bg-surface-raised p-0.5 text-xs font-semibold"
    >
      {routing.locales.map((l) => {
        const active = locale === l;
        return (
          <button
            key={l}
            type="button"
            onClick={() => {
              if (!active) window.location.replace(localePath(l) + window.location.hash);
            }}
            aria-current={active ? "true" : undefined}
            className={
              "inline-flex min-h-6 min-w-8 items-center justify-center rounded-control px-2 py-1.5 transition-colors " +
              (active
                ? "bg-ink text-ink-invert"
                : "text-muted hover:text-ink")
            }
          >
            {l.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
