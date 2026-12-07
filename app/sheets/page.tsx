import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sheet Library | TrackDesk",
  description: "Manage connected railway data sheets in the TrackDesk workspace.",
};

export default function SheetsPage() {
  return (
    <main className="page-shell sheets-page">
      <header className="topbar">
        <div className="page-context">
          <span className="section-kicker">DATA SOURCES</span>
          <strong>Sheet library</strong>
        </div>
        <div className="topbar-right"><span className="live-dot" /> 1 SHEET CONNECTED</div>
      </header>

      <section className="library-content">
        <div className="library-heading">
          <div className="eyebrow"><span /> YOUR WORKSPACE</div>
          <h1>Your sheets,<br /><em>all in one place.</em></h1>
          <p>Each connected Google Sheet can have its own page and purpose.</p>
        </div>

        <div className="sheet-list">
          <article className="sheet-tile">
            <div className="sheet-tile-icon" aria-hidden="true">⌕</div>
            <div className="sheet-tile-copy">
              <span className="record-label">CONNECTED SHEET</span>
              <h2>Train operations</h2>
              <p>Search train numbers and names, and view the latest reported details.</p>
            </div>
            <span className="sheet-connected"><span className="live-dot" /> Connected</span>
            <Link className="sheet-open-link" href="/lookup">Open lookup <span aria-hidden="true">→</span></Link>
          </article>

          <article className="sheet-coming-soon">
            <span className="coming-soon-icon" aria-hidden="true">＋</span>
            <div>
              <strong>More sheet pages coming soon</strong>
              <p>When you share another sheet, it can be added here as a separate page.</p>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
