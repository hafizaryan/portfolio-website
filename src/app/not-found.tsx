import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import "./not-found.css";

export const metadata: Metadata = {
  title: "404 · Hafiz Aryan Siregar",
  description: "The page you are looking for could not be found.",
};

const riseStyle = (index: number): CSSProperties =>
  ({ "--i": index }) as CSSProperties;

export default function NotFound() {
  const year = new Date().getFullYear();

  return (
    <>
      <div className="nf-paper" aria-hidden="true" />

      <main className="nf-page">
        <div className="nf-body">
          <p className="nf-kicker nf-rise" style={riseStyle(0)}>
            <span className="nf-dot" aria-hidden="true" />
            Error 404
          </p>

          <p className="nf-code nf-rise" style={riseStyle(1)} aria-hidden="true">
            4<span className="nf-code-accent">0</span>4
          </p>

          <h1 className="nf-title nf-rise" style={riseStyle(2)}>
            Page not found
          </h1>
          <p className="nf-desc nf-rise" style={riseStyle(3)}>
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>

          <div className="nf-actions nf-rise" style={riseStyle(4)}>
            <Link className="nf-btn nf-btn--primary" href="/en/">
              <span>Back to portfolio</span>
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
            <Link className="nf-btn nf-btn--secondary" href="/links/">
              View links
            </Link>
          </div>
        </div>

        <footer className="nf-footer">© {year} · Hafiz Aryan Siregar</footer>
      </main>
    </>
  );
}
