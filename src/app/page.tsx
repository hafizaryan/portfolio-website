export default function RootPage() {
  return (
    <main className="redirect-page">
      <meta httpEquiv="refresh" content="2;url=/en/" />
      <p className="redirect-text">
        Redirecting to{" "}
        <a href="/en/">Hafiz Aryan Siregar&apos;s portfolio</a>
      </p>
      <div className="redirect-bar" aria-hidden="true" />
    </main>
  );
}
