"use client";

import { Sidebar } from "@/components/app-shell/sidebar";
import { TopBar } from "@/components/app-shell/top-bar";
import { Cmdk } from "@/components/app-shell/cmdk";
import { MobileNav } from "@/components/app-shell/mobile-nav";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen overflow-hidden bg-background lg:h-screen">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden pb-16 lg:pb-0">
        <TopBar />
        <main className="flex-1 overflow-auto overscroll-contain">
          {children}
        </main>
      </div>
      <MobileNav />
      <Cmdk />
    </div>
  );
}
