import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Schibsted_Grotesk, JetBrains_Mono } from "next/font/google";
import { LocalizedHtml } from "@/components/localized-html";
import { SiteSkeleton } from "@/components/site-skeleton";
import { GithubIoRedirect } from "@/components/github-io-redirect";
import { PROFILE_NAME, SITE_ORIGIN } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  authors: [{ name: PROFILE_NAME, url: `${SITE_ORIGIN}/` }],
  creator: PROFILE_NAME,
};

const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <LocalizedHtml className={`${schibsted.variable} ${jetbrains.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
        />
      </head>
      <body>
        {children}
        <SiteSkeleton />
        <GithubIoRedirect />
        <noscript>
          <style>{".site-skeleton{display:none!important}"}</style>
        </noscript>
      </body>
    </LocalizedHtml>
  );
}
