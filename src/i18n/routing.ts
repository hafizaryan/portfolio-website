import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "id"],
  defaultLocale: "en",
  // Static export has no middleware, so never auto-detect the browser locale.
  localeDetection: false,
  // "/" is English, "/id/" is Indonesian.
  localePrefix: "as-needed",
});
