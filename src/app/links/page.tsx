import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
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
          <h1 className="link-name link-rise" style={riseStyle(1)}>
            {PROFILE_NAME}
          </h1>
        </header>

        <p className="link-section-label link-rise" style={riseStyle(3)}>
          Find me on
        </p>
        <ul className="link-list">
          <li className="link-rise" style={riseStyle(4)}>
            <a
              className="link-card"
              href="https://www.linkedin.com/in/hafizaryan/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="link-card-icon">
                <i className="fa-brands fa-linkedin-in" aria-hidden="true" />
              </span>
              <span className="link-card-text">
                <span className="link-card-title">LinkedIn</span>
                <span className="link-card-sub">in/hafizaryan</span>
              </span>
              <i
                className="link-card-arrow fa-solid fa-arrow-right"
                aria-hidden="true"
              />
            </a>
          </li>
          <li className="link-rise" style={riseStyle(5)}>
            <a
              className="link-card"
              href="https://github.com/hafizaryan"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="link-card-icon">
                <i className="fa-brands fa-github" aria-hidden="true" />
              </span>
              <span className="link-card-text">
                <span className="link-card-title">GitHub</span>
                <span className="link-card-sub">github.com/hafizaryan</span>
              </span>
              <i
                className="link-card-arrow fa-solid fa-arrow-right"
                aria-hidden="true"
              />
            </a>
          </li>
        </ul>

        <p className="link-section-label link-rise" style={riseStyle(6)}>
          Get in touch
        </p>
        <ul className="link-list">
          <li className="link-email-item link-rise" style={riseStyle(7)}>
            <a
              className="link-card link-card--email"
              href={`mailto:${EMAIL}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="link-card-icon">
                <i className="fa-solid fa-envelope" aria-hidden="true" />
              </span>
              <span className="link-card-text">
                <span className="link-card-title">Email</span>
                <span className="link-card-sub">{EMAIL}</span>
              </span>
            </a>
            <LinkCopyEmail email={EMAIL} />
          </li>
        </ul>

        <div className="link-cta-wrap link-rise" style={riseStyle(8)}>
          <Link
            className="link-cta"
            href="/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Visit portfolio</span>
            <i className="fa-solid fa-arrow-right" aria-hidden="true" />
          </Link>
        </div>
        </div>
      </main>
    </>
  );
}
