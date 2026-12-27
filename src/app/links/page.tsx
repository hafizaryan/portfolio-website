import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { ClickableCard } from "@astryxdesign/core/ClickableCard";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { LinkButton } from "@/components/link-button";
import { LinkCopyEmail } from "@/components/link-copy-email";
import { LINKS_URL, PROFILE_IMAGE, PROFILE_NAME } from "@/lib/site";
import "./link.css";

const EMAIL = "hi@hafizaryan.cv";
const title = `${PROFILE_NAME} | Links & Contact`;
const description = `Find ${PROFILE_NAME} on GitHub and LinkedIn, visit his full-stack development portfolio, or contact him by email.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: LINKS_URL },
  openGraph: {
    type: "profile",
    title,
    description,
    siteName: PROFILE_NAME,
    url: LINKS_URL,
    images: [PROFILE_IMAGE],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: [PROFILE_IMAGE],
  },
};

const riseStyle = (index: number): CSSProperties =>
  ({ "--i": index }) as CSSProperties;

export default function LinkPage() {

  return (
    <>
      <div className="link-paper" aria-hidden="true" />

      <main className="link-page">
        <div className="link-body">
          <header className="link-profile">
            <div className="link-avatar link-rise" style={riseStyle(0)}>
              <img
                className="link-avatar-img"
                src="/avatar.png"
                alt={PROFILE_NAME}
                width={96}
                height={96}
              />
            </div>
          <Heading level={1} className="link-name link-rise" style={riseStyle(1)}>
            {PROFILE_NAME}
          </Heading>
        </header>

        <p className="link-section-label link-rise" style={riseStyle(3)}>
          Find me on
        </p>
        <ul className="link-list">
          <li className="link-rise" style={riseStyle(4)}>
            <ClickableCard
              label="LinkedIn"
              href="https://www.linkedin.com/in/hafizaryan/"
              target="_blank"
              width="100%"
              padding={3}
            >
              <span className="link-card-body">
                <span className="link-card-icon">
                  <i className="fa-brands fa-linkedin-in" aria-hidden="true" />
                </span>
                <span className="link-card-text">
                  <Text type="body" weight="bold">LinkedIn</Text>
                  <Text type="supporting" color="secondary">in/hafizaryan</Text>
                </span>
                <i
                  className="link-card-arrow fa-solid fa-arrow-right"
                  aria-hidden="true"
                />
              </span>
            </ClickableCard>
          </li>
          <li className="link-rise" style={riseStyle(5)}>
            <ClickableCard
              label="GitHub"
              href="https://github.com/hafizaryan"
              target="_blank"
              width="100%"
              padding={3}
            >
              <span className="link-card-body">
                <span className="link-card-icon">
                  <i className="fa-brands fa-github" aria-hidden="true" />
                </span>
                <span className="link-card-text">
                  <Text type="body" weight="bold">GitHub</Text>
                  <Text type="supporting" color="secondary">github.com/hafizaryan</Text>
                </span>
                <i
                  className="link-card-arrow fa-solid fa-arrow-right"
                  aria-hidden="true"
                />
              </span>
            </ClickableCard>
          </li>
        </ul>

        <p className="link-section-label link-rise" style={riseStyle(6)}>
          Get in touch
        </p>
        <ul className="link-list">
          <li className="link-email-item link-rise" style={riseStyle(7)}>
            <ClickableCard
              label="Email"
              href={`mailto:${EMAIL}`}
              target="_blank"
              width="100%"
              padding={3}
            >
              <span className="link-card-body link-card-body--email">
                <span className="link-card-icon">
                  <i className="fa-solid fa-envelope" aria-hidden="true" />
                </span>
                <span className="link-card-text">
                  <Text type="body" weight="bold">Email</Text>
                  <Text type="supporting" color="secondary">{EMAIL}</Text>
                </span>
              </span>
            </ClickableCard>
            <LinkCopyEmail email={EMAIL} />
          </li>
        </ul>

        <div className="link-cta-wrap link-rise" style={riseStyle(8)}>
          <LinkButton
            variant="primary"
            size="md"
            width="100%"
            href="/"
            label="Visit portfolio"
          />
        </div>
        </div>
      </main>
    </>
  );
}
