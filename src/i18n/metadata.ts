import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { routing } from "./routing";
import { localePath } from "./paths";

export async function buildLocaleMetadata(locale: string): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "meta" });
  const url = localePath(locale);
  return {
    metadataBase: new URL("https://hafizaryan.github.io"),
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: url,
      languages: Object.fromEntries(
        routing.locales.map((l) => [l, localePath(l)]),
      ),
    },
    openGraph: {
      type: "website",
      url,
      title: t("title"),
      description: t("description"),
      siteName: "Hafiz Aryan Siregar",
      locale: locale === "id" ? "id_ID" : "en_US",
    },
    twitter: {
      card: "summary",
      title: t("title"),
      description: t("description"),
    },
    robots: { index: true, follow: true },
  };
}
