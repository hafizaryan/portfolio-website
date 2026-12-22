import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Schibsted_Grotesk, JetBrains_Mono } from "next/font/google";
import { LocalizedHtml } from "@/components/localized-html";
import { SiteSkeleton } from "@/components/site-skeleton";
import { GithubIoRedirect } from "@/components/github-io-redirect";
import { PROFILE_NAME, SITE_ORIGIN } from "@/lib/site";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "devicon/devicon.min.css";
import "./globals.css";

// GitHub Pages tidak bisa mengirim header HTTP, jadi CSP lewat meta.
// frame-ancestors tidak didukung lewat meta, jadi tidak disertakan.
// Next.js export butuh inline script untuk hidrasi, jadi script-src memakai unsafe-inline.
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' mailto:",
].join("; ");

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
        {process.env.NODE_ENV === "production" && (
          <meta httpEquiv="Content-Security-Policy" content={CSP} />
        )}
        <meta name="referrer" content="strict-origin-when-cross-origin" />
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
