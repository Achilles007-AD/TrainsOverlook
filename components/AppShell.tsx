"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import RailAiLogo from "@/components/RailAiLogo";
import Sidebar from "@/components/Sidebar";

export default function AppShell({ children }: { children: ReactNode }) {
  const isLandingPage = usePathname() === "/";

  return (
    <>
      <div className={`app-layout${isLandingPage ? " app-layout-landing" : ""}`}>
        {!isLandingPage && <Sidebar />}
        <div className="workspace">{children}</div>
      </div>
      <div className="corner-brand" role="img" aria-label="TrackDesk rail AI">
        <RailAiLogo className="rail-ai-mark" />
      </div>
    </>
  );
}
