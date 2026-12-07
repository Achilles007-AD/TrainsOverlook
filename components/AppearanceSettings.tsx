"use client";

import { useState, type ChangeEvent } from "react";
import { useAppearance, type FontSize } from "@/components/AppearanceProvider";

function isFontSize(value: string): value is FontSize {
  return value === "small" || value === "medium" || value === "large";
}

export default function AppearanceSettings() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme, fontSize, setFontSize } = useAppearance();

  function changeFontSize(event: ChangeEvent<HTMLSelectElement>) {
    const value = event.target.value;
    if (isFontSize(value)) setFontSize(value);
  }

  return (
    <div className="settings-section">
      <button
        className="sidebar-link settings-trigger"
        type="button"
        aria-expanded={isOpen}
        aria-controls="appearance-settings"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="nav-icon" aria-hidden="true">⚙</span>
        <span className="nav-copy">
          <strong>Settings</strong>
          <small>Appearance</small>
        </span>
        <span className={`settings-chevron${isOpen ? " is-open" : ""}`} aria-hidden="true">⌄</span>
      </button>

      {isOpen && (
        <section className="settings-panel" id="appearance-settings" aria-label="Appearance settings">
          <div className="settings-field">
            <span className="settings-label">THEME</span>
            <div className="theme-options" role="group" aria-label="Theme">
              <button type="button" aria-pressed={theme === "light"} onClick={() => setTheme("light")}>Light</button>
              <button type="button" aria-pressed={theme === "dark"} onClick={() => setTheme("dark")}>Dark</button>
            </div>
          </div>

          <label className="settings-field" htmlFor="font-size-setting">
            <span className="settings-label">FONT SIZE</span>
            <select id="font-size-setting" value={fontSize} onChange={changeFontSize}>
              <option value="small">Small</option>
              <option value="medium">Default</option>
              <option value="large">Large</option>
            </select>
          </label>
        </section>
      )}
    </div>
  );
}
