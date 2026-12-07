"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import RailAiLogo from "@/components/RailAiLogo";
import AppearanceSettings from "@/components/AppearanceSettings";

export default function Sidebar() {
  const pathname = usePathname();
  const trainLookupActive = pathname === "/lookup";
  const sheetLibraryActive = pathname === "/sheets";
  const [pinnedOpen, setPinnedOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const isOpen = pinnedOpen || (hovered && !dismissed);

  function closeSidebar() {
    setPinnedOpen(false);
    setDismissed(true);
  }

  function toggleSidebar() {
    if (pinnedOpen) {
      closeSidebar();
    } else {
      setPinnedOpen(true);
      setDismissed(false);
    }
  }

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setPinnedOpen(false);
        setDismissed(true);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div
      className={`sidebar-dock${isOpen ? " is-open" : ""}`}
      onMouseEnter={() => {
        setHovered(true);
        setDismissed(false);
      }}
      onMouseLeave={() => {
        setHovered(false);
        setDismissed(false);
      }}
    >
      <button
        className={`sidebar-toggle${pinnedOpen ? " is-pinned" : ""}`}
        type="button"
        aria-label={pinnedOpen ? "Close navigation" : isOpen ? "Keep navigation open" : "Open navigation"}
        aria-expanded={isOpen}
        data-pinned={pinnedOpen}
        aria-controls="trackdesk-sidebar"
        onClick={toggleSidebar}
      >
        <span className="menu-glyph" aria-hidden="true"><span /><span /><span /></span>
      </button>
      {isOpen && <button className="sidebar-backdrop" type="button" aria-label="Close navigation" onClick={closeSidebar} />}
      <aside id="trackdesk-sidebar" className="sidebar" aria-hidden={!isOpen} inert={!isOpen}>
        <Link className="sidebar-brand" href="/" aria-label="TrackDesk home" onClick={closeSidebar}>
          <RailAiLogo className="rail-ai-mark" />
          <span>
            <strong>TRACK<span>DESK</span></strong>
            <small>OPERATIONS WORKSPACE</small>
          </span>
        </Link>

        <nav className="sidebar-nav" aria-label="Main navigation">
          <div className="sidebar-group">
            <p className="sidebar-section-label">WORKSPACE</p>
            <Link className="sidebar-link" href="/lookup" aria-current={trainLookupActive ? "page" : undefined} onClick={closeSidebar}>
              <span className="nav-icon" aria-hidden="true">⌕</span>
              <span className="nav-copy">
                <strong>Train lookup</strong>
                <small>Live operations sheet</small>
              </span>
              <span className="nav-live-dot" aria-label="Connected" />
            </Link>
          </div>

          <div className="sidebar-group">
            <p className="sidebar-section-label">DATA SOURCES</p>
            <Link className="sidebar-link" href="/sheets" aria-current={sheetLibraryActive ? "page" : undefined} onClick={closeSidebar}>
              <span className="nav-icon" aria-hidden="true">▤</span>
              <span className="nav-copy">
                <strong>Sheet library</strong>
                <small>Manage connected sheets</small>
              </span>
              <span className="nav-count">1</span>
            </Link>
          </div>
        </nav>

        <AppearanceSettings />

        <div className="sidebar-status">
          <span className="live-dot" />
          <span>
            <strong>1 sheet connected</strong>
            <small>Google Sheets · read-only</small>
          </span>
        </div>
      </aside>
    </div>
  );
}
