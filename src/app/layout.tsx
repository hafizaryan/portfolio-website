import type { ReactNode } from "react";
import type { Metadata } from "next";
import "./globals.css";
import { LocalizedHtml } from "@/components/localized-html";
import { AstryxProvider } from "@/components/astryx-provider";
import { SiteSkeleton } from "@/components/site-skeleton";
import { SmoothScroll } from "@/components/smooth-scroll";
import { GithubIoRedirect } from "@/components/github-io-redirect";
import { PROFILE_NAME, SITE_ORIGIN } from "@/lib/site";
import "lenis/dist/lenis.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "devicon/devicon.min.css";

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

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <LocalizedHtml>
      <head>
        {process.env.NODE_ENV === "production" && (
          <meta httpEquiv="Content-Security-Policy" content={CSP} />
        )}
        <meta name="referrer" content="strict-origin-when-cross-origin" />
      </head>
      <body>
        <AstryxProvider>{children}</AstryxProvider>
        <SmoothScroll />
        <SiteSkeleton />
        <GithubIoRedirect />
        <noscript>
          <style>{".site-skeleton{display:none!important}"}</style>
        </noscript>
      </body>
    </LocalizedHtml>
  );
}
