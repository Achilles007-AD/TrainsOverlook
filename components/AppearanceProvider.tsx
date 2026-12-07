"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Theme = "light" | "dark";
export type FontSize = "small" | "medium" | "large";

type AppearanceContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  fontSize: FontSize;
  setFontSize: (fontSize: FontSize) => void;
};

const AppearanceContext = createContext<AppearanceContextValue | null>(null);

function isTheme(value: string | null): value is Theme {
  return value === "light" || value === "dark";
}

function isFontSize(value: string | null): value is FontSize {
  return value === "small" || value === "medium" || value === "large";
}

export function AppearanceProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [fontSize, setFontSize] = useState<FontSize>("medium");
  const [preferencesLoaded, setPreferencesLoaded] = useState(false);

  useEffect(() => {
    const storedTheme = localStorage.getItem("trackdesk-theme");
    const storedFontSize = localStorage.getItem("trackdesk-font-size");

    if (isTheme(storedTheme)) setTheme(storedTheme);
    if (isFontSize(storedFontSize)) setFontSize(storedFontSize);
    setPreferencesLoaded(true);
  }, []);

  useEffect(() => {
    if (!preferencesLoaded) return;

    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.fontSize = fontSize;
    localStorage.setItem("trackdesk-theme", theme);
    localStorage.setItem("trackdesk-font-size", fontSize);
  }, [fontSize, preferencesLoaded, theme]);

  return (
    <AppearanceContext.Provider value={{ theme, setTheme, fontSize, setFontSize }}>
      {children}
    </AppearanceContext.Provider>
  );
}

export function useAppearance() {
  const appearance = useContext(AppearanceContext);
  if (!appearance) throw new Error("useAppearance must be used within AppearanceProvider.");
  return appearance;
}
