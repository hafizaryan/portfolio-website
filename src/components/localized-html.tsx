"use client";

import type { ReactNode } from "react";
import { useParams } from "next/navigation";
import { routing } from "@/i18n/routing";

// The root layout sits above [locale]. useParams also sees it during static export.
export function LocalizedHtml({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { locale } = useParams<{ locale?: string }>();

  return (
    <html lang={locale ?? routing.defaultLocale} className={className}>
      {children}
    </html>
  );
}
