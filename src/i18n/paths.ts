import { SITE_ORIGIN } from "@/lib/site";
import { routing } from "./routing";

/** Public path for a locale: "/" for the default locale, "/id/" for others. */
export function localePath(locale: string): string {
  return locale === routing.defaultLocale ? "/" : `/${locale}/`;
}

export function localeUrl(locale: string): string {
  return SITE_ORIGIN + localePath(locale);
}

export const languageAlternates = {
  ...Object.fromEntries(
    routing.locales.map((locale) => [locale, localeUrl(locale)]),
  ),
  "x-default": localeUrl(routing.defaultLocale),
};
