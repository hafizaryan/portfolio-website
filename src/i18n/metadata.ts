import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { PROFILE_IMAGE, PROFILE_NAME } from "@/lib/site";
import { routing } from "./routing";
import { languageAlternates, localeUrl } from "./paths";

export async function buildLocaleMetadata(locale: string): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "meta" });
  const url = localeUrl(locale);
  const title = t("title");
  const description = t("description");

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: languageAlternates,
    },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: PROFILE_NAME,
      locale: locale === "id" ? "id_ID" : "en_US",
      alternateLocale: locale === "id" ? "en_US" : "id_ID",
      images: [PROFILE_IMAGE],
    },
    twitter: {
      card: "summary",
      title,
      description,
      images: [PROFILE_IMAGE],
    },
    robots: { index: true, follow: true },
  };
}

export async function buildProfileJsonLd(locale: string) {
  const t = await getTranslations({ locale });
  const home = localeUrl(routing.defaultLocale);
  const url = localeUrl(locale);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${home}#website`,
        name: PROFILE_NAME,
        url: home,
        inLanguage: routing.locales,
        publisher: { "@id": `${home}#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${url}#profile`,
        url,
        name: t("meta.title"),
        description: t("meta.description"),
        inLanguage: locale,
        isPartOf: { "@id": `${home}#website` },
        mainEntity: {
          "@type": "Person",
          "@id": `${home}#person`,
          name: PROFILE_NAME,
          alternateName: "hafizaryan",
          url: home,
          image: PROFILE_IMAGE.url,
          jobTitle: t("hero.role"),
          worksFor: {
            "@type": "Organization",
            name: t("experience.items.pertaminaCurrent.org"),
          },
          sameAs: [
            "https://github.com/hafizaryan",
            "https://www.linkedin.com/in/hafizaryan/",
          ],
          knowsAbout: [
            "Web development",
            "Cloud computing",
            "Data",
            "Computer vision",
          ],
        },
      },
    ],
  };
}
