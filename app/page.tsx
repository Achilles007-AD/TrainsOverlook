import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import RailAiLogo from "@/components/RailAiLogo";

export const metadata: Metadata = {
  title: "TrackDesk | Railway Operations Workspace",
  description: "A focused workspace for searching train information and reviewing operational details.",
};

export default function HomePage() {
  return (
    <main className="landing-page">
      <header className="landing-header">
        <Link className="landing-brand" href="/" aria-label="TrackDesk home">
          <RailAiLogo className="landing-mark" />
          <span>
            <strong>TRACKDESK</strong>
            <small>RAIL OPERATIONS WORKSPACE</small>
          </span>
        </Link>

        <nav className="landing-nav" aria-label="Landing page navigation">
          <a href="#capabilities">Capabilities</a>
          <Link href="/sheets">Sheet library</Link>
        </nav>

        <Link className="landing-header-cta" href="/lookup">
          Open workspace <span aria-hidden="true">→</span>
        </Link>
      </header>

      <section className="landing-hero">
        <div className="landing-copy">
          <div className="landing-eyebrow"><span className="live-dot" /> TRAIN OPERATIONS · WORKSPACE</div>
          <h1>Railway information,<br /><em>made easier to follow.</em></h1>
          <p className="landing-description">
            A clear place to search train data and review station, locomotive, status and last reported time.
          </p>
          <div className="landing-actions">
            <Link className="landing-primary" href="/lookup">
              Enter train lookup <span aria-hidden="true">→</span>
            </Link>
            <a className="landing-secondary" href="#capabilities">
              Explore features <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="landing-assurance">
            <span className="assurance-mark"><RailAiLogo className="landing-assurance-icon" /></span>
            <span>
              <strong>One connected workspace</strong>
              <small>Train lookup powered by your Google Sheet</small>
            </span>
          </div>
        </div>

        <div className="landing-visual">
          <Image
            src="/railway-hero.svg"
            width={1040}
            height={780}
            alt="A passenger train approaching through a mountain valley at sunrise"
            priority
          />
          <div className="visual-caption">
            <span className="visual-caption-dot" />
            <span>RAIL DATA WORKSPACE</span>
          </div>
        </div>
      </section>

      <section className="landing-features" id="capabilities">
        <div className="features-heading">
          <div className="landing-eyebrow">BUILT FOR QUICK LOOKUPS</div>
          <h2>From train number to useful details.</h2>
          <p>Keep the information you need easy to search, read and extend as more sheets are connected.</p>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <span className="feature-icon" aria-hidden="true">⌕</span>
            <h3>Search simply</h3>
            <p>Look up records by train number or train name from one focused search.</p>
          </article>
          <article className="feature-card">
            <span className="feature-icon" aria-hidden="true">↗</span>
            <h3>See the full picture</h3>
            <p>Review the reported station, locomotive, status, time and remarks together.</p>
          </article>
          <article className="feature-card">
            <span className="feature-icon" aria-hidden="true">▤</span>
            <h3>Grow with your sheets</h3>
            <p>Give each future data source its own page in the sheet library.</p>
          </article>
        </div>
      </section>

      <section className="landing-cta">
        <div>
          <span className="landing-eyebrow">READY WHEN YOU ARE</span>
          <h2>Open your train workspace.</h2>
          <p>Search your connected sheet and get to the information you need.</p>
        </div>
        <Link className="landing-primary" href="/lookup">
          Enter train lookup <span aria-hidden="true">→</span>
        </Link>
      </section>

      <footer className="landing-footer">
        <span>TRACKDESK · RAIL OPERATIONS WORKSPACE</span>
        <span>Information is based on the connected Google Sheet.</span>
      </footer>
    </main>
  );
}
