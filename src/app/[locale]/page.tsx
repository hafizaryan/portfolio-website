import { LocaleHome } from "@/components/locale-home";
import { routing } from "@/i18n/routing";

export const dynamicParams = false;

export function generateStaticParams() {
  // The default locale is served at "/", so only the other locales live here.
  return routing.locales
    .filter((locale) => locale !== routing.defaultLocale)
    .map((locale) => ({ locale }));
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <LocaleHome locale={locale} />;
}
