"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { BarChart3, Calendar, LayoutDashboard, Megaphone, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const items = [
  ["Dashboard", "/dashboard", LayoutDashboard],
  ["Campaigns", "/campaigns", Megaphone],
  ["Calendar", "/calendar", Calendar],
  ["Analytics", "/analytics", BarChart3],
] as const;

function MobileNavContent() {
  const pathname = usePathname();
  const workspaceId = pathname.match(/\/workspace\/([^/]+)/)?.[1] ?? "default";
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex h-16 items-center justify-around border-t border-black/10 bg-white/90 px-2 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_rgba(0,0,0,.06)] backdrop-blur-xl lg:hidden">
      {items.map(([label, href, Icon]) => {
        const target = `/workspace/${workspaceId}${href}`;
        const active = pathname === target || pathname.startsWith(`${target}/`);
        return <Link key={label} href={target} className={cn("flex min-w-16 flex-col items-center gap-1 rounded-xl px-2 py-1.5 text-[10px] font-medium transition-all", active ? "bg-black text-white shadow-sm" : "text-muted-foreground hover:bg-black/5")}><Icon className="h-4 w-4" /><span>{label}</span></Link>;
      })}
      <Link href={`/workspace/${workspaceId}/settings/general`} className="flex min-w-16 flex-col items-center gap-1 rounded-xl px-2 py-1.5 text-[10px] font-medium text-muted-foreground transition-all hover:bg-black/5"><MoreHorizontal className="h-4 w-4" /><span>More</span></Link>
    </nav>
  );
}

export function MobileNav() {
  return (
    <Suspense fallback={null}>
      <MobileNavContent />
    </Suspense>
  );
}
