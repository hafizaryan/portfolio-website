import type { Metadata } from "next";
import { SITE_ORIGIN } from "@/lib/site";

// GitHub Pages tidak punya redirect server, jadi /en/ diarahkan ke / lewat meta refresh.
export const metadata: Metadata = {
  title: "Hafiz Aryan Siregar",
  robots: { index: false, follow: true },
  alternates: { canonical: `${SITE_ORIGIN}/` },
};

export default function EnRedirect() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/" />
      <p>
        <a href="/">Continue to hafizaryan.cv</a>
      </p>
    </>
  );
}
