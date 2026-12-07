import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Train Lookup | TrackDesk",
  description: "Search train numbers or names and review locomotive, station and reported status.",
};

export default function TrainLookupLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
