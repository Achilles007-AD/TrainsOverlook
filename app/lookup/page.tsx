"use client";

import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

type RecordItem = {
  train: string; division: string; direction: string; boardNo: string; siNo: string;
  trainName: string; loco: string; station: string; status: string; time: string;
  remarks: string; foisId: string; rowNumber: number;
};

const REFRESH_MS = Number(process.env.NEXT_PUBLIC_REFRESH_MS || 10000);

function statusClass(status: string) {
  const value = status.toLowerCase();
  if (value.includes("dep")) return "status status-dep";
  if (value.includes("arr")) return "status status-arr";
  return "status";
}

export default function TrainLookupPage() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [suggestionError, setSuggestionError] = useState("");
  const [submitted, setSubmitted] = useState("");
  const [records, setRecords] = useState<RecordItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState("");
  const [autoRefresh, setAutoRefresh] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const term = query.trim();
    if (term.length < 2) {
      setSuggestions([]);
      setSuggestionError("");
      return;
    }

    const controller = new AbortController();
    setSuggestions([]);
    setSuggestionError("");
    const timer = window.setTimeout(async () => {
      try {
        const response = await fetch(
          `/api/trains?q=${encodeURIComponent(term)}&mode=suggestions`,
          { cache: "no-store", signal: controller.signal },
        );
        const payload = await response.json();
        if (!response.ok) throw new Error(payload.error || "Could not load train name suggestions.");
        setSuggestions(payload.suggestions || []);
      } catch (err) {
        if (controller.signal.aborted) return;
        setSuggestionError(err instanceof Error ? err.message : "Could not load train name suggestions.");
      }
    }, 250);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const lookup = useCallback(async (term: string, quiet = false) => {
    if (!term.trim()) return;
    if (!quiet) setLoading(true);
    try {
      const response = await fetch(`/api/trains?q=${encodeURIComponent(term)}`, { cache: "no-store" });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Lookup failed.");
      setRecords(payload.records || []);
      setError("");
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      if (!quiet) setRecords([]);
    } finally {
      if (!quiet) setLoading(false);
    }
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const term = query.trim();
    if (!term) {
      setError("Enter a train number or train name.");
      inputRef.current?.focus();
      return;
    }
    setSubmitted(term);
    lookup(term);
  }

  useEffect(() => {
    if (!submitted || !autoRefresh) return;
    const timer = window.setInterval(() => lookup(submitted, true), REFRESH_MS);
    return () => window.clearInterval(timer);
  }, [submitted, autoRefresh, lookup]);

  return (
    <main className="page-shell">
      <header className="topbar">
        <div className="topbar-leading">
          <Link className="workspace-home-link" href="/" aria-label="Return to home page">
            <span aria-hidden="true">←</span> Home
          </Link>
          <div className="page-context">
            <span className="section-kicker">WORKSPACE</span>
            <strong>Train lookup</strong>
          </div>
        </div>
        <div className="topbar-right"><span className="live-dot" /> SHEET SYNC</div>
      </header>

      <section className="hero">
        <div className="eyebrow"><span /> RAIL OPERATIONS · QUICK LOOKUP</div>
        <h1>Train information,<br /><em>without the wait.</em></h1>
        <p>Search by train number or train name to find its locomotive, current station and status.</p>

        <form className="search-panel" onSubmit={submit}>
          <label htmlFor="train-search">TRAIN NUMBER OR TRAIN NAME</label>
          <div className="search-row">
            <span className="search-icon">⌕</span>
            <input
              ref={inputRef}
              id="train-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              list="train-name-suggestions"
              placeholder="e.g. 00630 or WDSG"
              autoComplete="off"
            />
            <datalist id="train-name-suggestions">
              {suggestions.map((name) => <option key={name} value={name} />)}
            </datalist>
            <button type="submit" disabled={loading}>{loading ? "Searching…" : "Find train"} <span>→</span></button>
          </div>
          <div className="search-hint">Type two or more characters for train name suggestions. Searches both TRAIN and Train Name.</div>
          {suggestionError && <div className="search-hint" role="status">{suggestionError}</div>}
        </form>
      </section>

      <section className="results-section">
        <div className="results-heading">
          <div><div className="section-kicker">LOOKUP RESULTS</div><h2>{submitted ? `Matches for “${submitted}”` : "Train details"}</h2></div>
          <label className="refresh-toggle">
            <input type="checkbox" checked={autoRefresh} onChange={(event) => setAutoRefresh(event.target.checked)} />
            <span className="toggle-track" /><span>Auto-refresh</span>
          </label>
        </div>

        {error && <div className="notice error"><strong>Unable to load data</strong><span>{error}</span></div>}
        {!submitted && !error && <div className="empty-state"><div className="empty-icon">⌕</div><strong>Ready when you are</strong><span>Enter a train number or train name above to see matching records.</span></div>}
        {submitted && !error && records.length === 0 && !loading && <div className="empty-state"><div className="empty-icon">∅</div><strong>No matching train found</strong><span>Check the spelling or number and try again.</span></div>}

        {records.length > 0 && <div className="record-list">
          {records.map((record, index) => (
            <article className="record-card" key={`${record.rowNumber}-${index}`}>
              <div className="record-top">
                <div><span className="record-label">TRAIN</span><h3>{record.train || "—"}</h3><span className="train-name">{record.trainName || "Train name unavailable"}</span></div>
                <div className="record-status">
                  <span className="record-label">CURRENT STATUS</span>
                  <span className={statusClass(record.status)}>{record.status || "Status unavailable"}</span>
                </div>
              </div>
              <div className="record-grid">
                <div className="data-cell"><span>LOCOMOTIVE (LOCO)</span><strong>{record.loco || "—"}</strong></div>
                <div className="data-cell"><span>STATION</span><strong>{record.station || "—"}</strong></div>
                <div className="data-cell"><span>LAST REPORTED TIME</span><strong>{record.time || "—"}</strong></div>
                <div className="data-cell"><span>DIVISION / DIRECTION</span><strong>{[record.division, record.direction].filter(Boolean).join(" / ") || "—"}</strong></div>
              </div>
              {record.remarks && <div className="remarks"><span>REMARKS</span><p>{record.remarks}</p></div>}
              <div className="record-foot"><span>Sheet row {record.rowNumber}</span><span>Record {index + 1} of {records.length}</span></div>
            </article>
          ))}
        </div>}
        {lastUpdated && records.length > 0 && <div className="updated-line"><span className="live-dot" /> Last checked {lastUpdated} · refreshes every {Math.round(REFRESH_MS / 1000)} seconds</div>}
      </section>

      <footer><span>TRACKDESK</span><span>INFORMATION SHOWN IS BASED ON THE CONNECTED GOOGLE SHEET.</span></footer>
    </main>
  );
}
