import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { MarqueeStrip } from "@/components/marquee-strip";
import { About } from "@/components/about";
import { Experience } from "@/components/experience";
import { Education } from "@/components/education";
import { Bootcamp } from "@/components/bootcamp";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { Recommendations } from "@/components/recommendations";
import { Footer } from "@/components/footer";
import { MobileDock } from "@/components/mobile-dock";
import { PullToRefresh } from "@/components/pull-to-refresh";
import { MotionProvider } from "@/components/motion-provider";
import { buildProfileJsonLd } from "@/i18n/metadata";

/** Full portfolio page for one locale, wrapped in its i18n + motion providers. */
export async function LocaleHome({ locale }: { locale: string }) {
  setRequestLocale(locale);
  const profile = await buildProfileJsonLd(locale);
  const nav = await getTranslations({ locale, namespace: "nav" });

  return (
    <NextIntlClientProvider>
      <MotionProvider>
        <a
          href="#main"
          className="fixed left-4 top-4 z-[70] -translate-y-[200%] rounded-control bg-ink px-4 py-2 text-sm font-semibold text-ink-invert focus-visible:translate-y-0"
        >
          {nav("skipToContent")}
        </a>
        <Navbar />
        <PullToRefresh />
        <main id="main" className="site-content">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(profile).replace(/</g, "\\u003c"),
            }}
          />
          <Hero />
          <MarqueeStrip />
          <div className="hero-curtain">
            <About />
            <Experience />
            <Education />
            <Bootcamp />
            <Projects />
            <Skills />
            <Recommendations />
            {/* Anchor sentinel: #contact can't live on the fixed footer, so
                scrolling here reveals the unified Contact + Footer curtain. */}
            <div id="contact" className="h-px" aria-hidden="true" />
          </div>
        </main>
        <Footer />
        <MobileDock />
      </MotionProvider>
    </NextIntlClientProvider>
  );
}
