import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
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
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { MobileDock } from "@/components/mobile-dock";
import { MotionProvider } from "@/components/motion-provider";
import { localePath } from "@/i18n/paths";

/** Full portfolio page for one locale, wrapped in its i18n + motion providers. */
export function LocaleHome({ locale }: { locale: string }) {
  setRequestLocale(locale);

  return (
    <NextIntlClientProvider>
      <MotionProvider>
        <Navbar />
        <main className="site-content">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Person",
                name: "Hafiz Aryan Siregar",
                url: `https://hafizaryan.github.io${localePath(locale)}`,
                jobTitle: "Web Developer",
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
              }),
            }}
          />
          <Hero />
          <MarqueeStrip />
          <About />
          <Experience />
          <Education />
          <Bootcamp />
          <Projects />
          <Skills />
          <Recommendations />
          <Contact />
        </main>
        <Footer />
        <MobileDock />
      </MotionProvider>
    </NextIntlClientProvider>
  );
}
