import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <style>{`
        .nf-root {
          min-height: 100vh;
          min-height: 100svh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem 1rem;
          background-color: hsl(0 0% 98%);
          color: hsl(0 0% 10%);
          font-family: var(--font-poppins), -apple-system, BlinkMacSystemFont,
            "Segoe UI", Poppins, Roboto, system-ui, sans-serif;
          font-weight: 300;
          line-height: 1.6;
        }
        .dark .nf-root {
          background-color: hsl(0 0% 7%);
          color: hsl(0 0% 98%);
        }
        .nf-card {
          width: 100%;
          max-width: 26rem;
          text-align: center;
        }
        .nf-label {
          font-size: 0.875rem;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: hsl(40 90% 42%);
        }
        .dark .nf-label {
          color: hsl(45 100% 72%);
        }
        .nf-title {
          position: relative;
          margin: 1.75rem 0 0;
          font-size: clamp(3.5rem, 12vw, 6rem);
          font-weight: 600;
          letter-spacing: -0.02em;
          line-height: 1.05;
          color: hsl(0 0% 10%);
        }
        .dark .nf-title {
          color: hsl(0 0% 98%);
        }
        .nf-title::after {
          content: "";
          display: block;
          width: 45px;
          height: 4px;
          margin: 0.75rem auto 0;
          border-radius: 3px;
          background: linear-gradient(90deg, hsl(45 100% 72%), hsl(35 100% 68%));
        }
        .nf-heading {
          margin: 1.25rem 0 0;
          font-size: 1.5rem;
          font-weight: 600;
          letter-spacing: -0.02em;
        }
        .nf-text {
          margin: 1.25rem auto 0;
          max-width: 24rem;
          color: hsl(0 0% 45%);
          font-size: 0.9375rem;
          line-height: 1.6;
        }
        .dark .nf-text {
          color: hsl(0 0% 72%);
        }
        .nf-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          margin-top: 2rem;
          padding: 0.75rem 1.75rem;
          border-radius: 0.75rem;
          background: linear-gradient(135deg, hsl(45 100% 72%), hsl(35 100% 68%));
          color: hsl(0 0% 7%);
          font-size: 0.9375rem;
          font-weight: 500;
          text-decoration: none;
          box-shadow: 0 10px 30px -12px hsla(45 100% 72% / 0.4);
          transition: filter 0.2s ease, box-shadow 0.2s ease;
        }
        .nf-btn:hover {
          filter: brightness(1.1);
        }
        .nf-btn svg {
          width: 1rem;
          height: 1rem;
        }
        .nf-links {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1.5rem;
          margin-top: 1.5rem;
        }
        .nf-link {
          display: inline-flex;
          align-items: center;
          gap: 0.375rem;
          font-size: 0.9375rem;
          font-weight: 500;
          color: hsl(0 0% 45%);
          text-decoration: none;
          transition: color 0.2s ease;
        }
        .dark .nf-link {
          color: hsl(0 0% 72%);
        }
        .nf-link:hover {
          color: hsl(0 0% 10%);
        }
        .dark .nf-link:hover {
          color: hsl(0 0% 98%);
        }
        .nf-link svg {
          width: 1rem;
          height: 1rem;
        }
        .nf-dot {
          width: 4px;
          height: 4px;
          border-radius: 9999px;
          background: hsl(0 0% 80%);
        }
        .dark .nf-dot {
          background: hsl(0 0% 25%);
        }
      `}</style>

      <div className="nf-root">
        <div className="nf-card">
          <p className="nf-label">Error 404</p>

          <h1 className="nf-title" aria-label="404">
            404
          </h1>

          <p className="nf-heading">Oops! This page wandered off.</p>

          <p className="nf-text">
            The page you&apos;re looking for doesn&apos;t exist or has been
            moved. Let&apos;s get you back on track.
          </p>

          <Link href="/" className="nf-btn" aria-label="Back to Home">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Back to Home
          </Link>

          <div className="nf-links">
            <Link href="/projects" className="nf-link" aria-label="Projects">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
              </svg>
              Projects
            </Link>
            <span className="nf-dot" aria-hidden="true" />
            <Link href="/contact" className="nf-link" aria-label="Contact">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              Contact
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
