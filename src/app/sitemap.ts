import type { MetadataRoute } from "next";
import { languageAlternates, localeUrl } from "@/i18n/paths";
import { routing } from "@/i18n/routing";
import { LINKS_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...routing.locales.map((locale) => ({
      url: localeUrl(locale),
      alternates: { languages: languageAlternates },
      changeFrequency: "monthly" as const,
      priority: locale === routing.defaultLocale ? 1 : 0.9,
    })),
    {
      url: LINKS_URL,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
