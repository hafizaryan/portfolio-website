import type { Metadata } from "next";
import { LocaleHome } from "@/components/locale-home";
import { buildLocaleMetadata } from "@/i18n/metadata";
import { routing } from "@/i18n/routing";

export function generateMetadata(): Promise<Metadata> {
  return buildLocaleMetadata(routing.defaultLocale);
}

export default function RootPage() {
  return <LocaleHome locale={routing.defaultLocale} />;
}
