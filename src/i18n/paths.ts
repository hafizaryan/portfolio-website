import { routing } from "./routing";

/** Public path for a locale: "/" for the default locale, "/id/" for others. */
export function localePath(locale: string): string {
  return locale === routing.defaultLocale ? "/" : `/${locale}/`;
}
