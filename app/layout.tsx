import type { Metadata } from "next";
import "./globals.css";
import "./navigation.css";
import "./preferences.css";
import "./landing.css";
import AppShell from "@/components/AppShell";
import { AppearanceProvider } from "@/components/AppearanceProvider";

export const metadata: Metadata = {
  title: "TrackDesk | Railway Operations",
  description: "A focused workspace for searching train information and reviewing operational details.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <AppearanceProvider>
          <AppShell>{children}</AppShell>
        </AppearanceProvider>
      </body>
    </html>
  );
}
