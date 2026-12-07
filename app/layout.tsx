import type { Metadata } from "next";
import "./globals.css";
import "./navigation.css";
import "./preferences.css";
import Sidebar from "@/components/Sidebar";
import RailAiLogo from "@/components/RailAiLogo";

export const metadata: Metadata = {
  title: "Train Lookup | Live Operations",
  description: "Search train numbers or train names and view locomotive, station and running status.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="app-layout">
          <Sidebar />
          <div className="workspace">{children}</div>
        </div>
        <div className="corner-brand" role="img" aria-label="TrackDesk rail AI">
          <RailAiLogo className="rail-ai-mark" />
        </div>
      </body>
    </html>
  );
}
