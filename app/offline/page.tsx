import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Offline",
  description:
    "You're offline. Please check your internet connection and try again.",
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <>
      <style>{`
        .offline-root {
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
        .dark .offline-root {
          background-color: hsl(0 0% 7%);
          color: hsl(0 0% 98%);
        }
        .offline-card {
          width: 100%;
          max-width: 26rem;
          text-align: center;
        }
        .offline-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 5rem;
          height: 5rem;
          margin: 0 auto;
          border-radius: 9999px;
          border: 1px solid hsl(0 0% 85%);
          background: linear-gradient(180deg, hsl(45 70% 97%), hsl(45 55% 92%));
          box-shadow: -4px 8px 24px hsla(0 0% 0% / 0.08);
          color: hsl(40 90% 42%);
        }
        .dark .offline-icon {
          border: 1px solid hsl(0 0% 25% / 0.6);
          background: linear-gradient(180deg, hsl(240 2% 15%), hsl(240 2% 10%));
          box-shadow: -4px 8px 24px hsla(0 0% 0% / 0.25);
          color: hsl(45 100% 72%);
        }
        .offline-icon svg {
          width: 2.5rem;
          height: 2.5rem;
        }
        .offline-title {
          position: relative;
          margin: 1.75rem 0 0;
          font-size: clamp(1.75rem, 4vw, 2.5rem);
          font-weight: 600;
          letter-spacing: -0.02em;
          line-height: 1.15;
        }
        .offline-title::after {
          content: "";
          display: block;
          width: 45px;
          height: 4px;
          margin: 0.75rem auto 0;
          border-radius: 3px;
          background: linear-gradient(90deg, hsl(45 100% 72%), hsl(35 100% 68%));
        }
        .offline-text {
          margin: 1.25rem auto 0;
          max-width: 24rem;
          color: hsl(0 0% 45%);
          font-size: 0.9375rem;
          line-height: 1.6;
        }
        .dark .offline-text {
          color: hsl(0 0% 72%);
        }
        .offline-btn {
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
        .offline-btn:hover {
          filter: brightness(1.1);
        }
        .offline-btn svg {
          width: 1rem;
          height: 1rem;
        }
      `}</style>

      <main className="offline-root">
        <div className="offline-card">
          <span className="offline-icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="1" y1="1" x2="23" y2="23" />
              <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55" />
              <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39" />
              <path d="M10.71 5.05A16 16 0 0 1 22.58 9" />
              <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88" />
              <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
              <line x1="12" y1="20" x2="12.01" y2="20" />
            </svg>
          </span>

          <h1 className="offline-title">You&apos;re Offline</h1>

          <p className="offline-text">
            It looks like you&apos;ve lost your internet connection. Please
            check your connection and try again.
          </p>

          <a className="offline-btn" href="." aria-label="Retry connection">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 12a9 9 0 1 1-2.64-6.36" />
              <polyline points="21 3 21 9 15 9" />
            </svg>
            Retry
          </a>
        </div>
      </main>
    </>
  );
}
