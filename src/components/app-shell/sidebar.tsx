"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Megaphone,
  Sparkles,
  Calendar as CalendarIcon,
  Mail,
  FileText,
  Globe,
  Link2,
  BarChart3,
  Image as ImageIcon,
  Palette,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Suspense, useState } from "react";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Campaigns", href: "/campaigns", icon: Megaphone },
  { name: "Content Studio", href: "/content-studio", icon: Sparkles },
  { name: "Calendar", href: "/calendar", icon: CalendarIcon },
];

const marketing = [
  { name: "Email", href: "/email/contacts", icon: Mail },
  { name: "Forms", href: "/forms", icon: FileText },
  { name: "Landing Pages", href: "/landing-pages", icon: Globe },
  { name: "Links", href: "/links", icon: Link2 },
];

const management = [
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Assets", href: "/assets", icon: ImageIcon },
  { name: "Brand Kit", href: "/brand-kit", icon: Palette },
];

function SidebarContent() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  // Extract workspaceId from pathname like /workspace/abc-123/dashboard
  const workspaceMatch = pathname.match(/\/workspace\/([^/]+)/);
  const workspaceId = workspaceMatch ? workspaceMatch[1] : "default";

  const getHref = (href: string) => `/workspace/${workspaceId}${href}`;

  const isActive = (href: string) => {
    const fullHref = getHref(href);
    return pathname === fullHref || pathname.startsWith(fullHref + "/");
  };

  return (
    <motion.aside
      initial={{ width: collapsed ? 64 : 256 }}
      animate={{ width: collapsed ? 64 : 256 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="hidden h-full flex-col border-r border-black/10 bg-white/90 shadow-[8px_0_30px_rgba(0,0,0,0.03)] backdrop-blur-xl lg:flex"
    >
      <div className="flex h-14 items-center justify-between px-4">
        {!collapsed && (
          <span className="flex items-center gap-2 text-sm font-semibold tracking-[-0.04em]"><span className="flex h-5 items-center overflow-hidden rounded bg-white px-1.5"><Image src="/webfx-logo.svg" alt="WebFX" width={74} height={22} className="h-4 w-auto" /></span><span className="text-muted-foreground">×</span> SHADOW<span className="text-muted-foreground">.</span></span>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className="h-8 w-8"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      <Separator />

      <ScrollArea className="flex-1 py-4">
        <nav className="space-y-6 px-3">
          <div>
            {!collapsed && (
              <p className="mb-2 px-2 text-xs font-medium text-muted-foreground">
                Main
              </p>
            )}
            <ul className="space-y-1">
              {navigation.map((item) => (
                <SidebarItem
                  key={item.name}
                  item={{ ...item, href: getHref(item.href) }}
                  active={isActive(item.href)}
                  collapsed={collapsed}
                />
              ))}
            </ul>
          </div>

          <div>
            {!collapsed && (
              <p className="mb-2 px-2 text-xs font-medium text-muted-foreground">
                Marketing
              </p>
            )}
            <ul className="space-y-1">
              {marketing.map((item) => (
                <SidebarItem
                  key={item.name}
                  item={{ ...item, href: getHref(item.href) }}
                  active={isActive(item.href)}
                  collapsed={collapsed}
                />
              ))}
            </ul>
          </div>

          <div>
            {!collapsed && (
              <p className="mb-2 px-2 text-xs font-medium text-muted-foreground">
                Management
              </p>
            )}
            <ul className="space-y-1">
              {management.map((item) => (
                <SidebarItem
                  key={item.name}
                  item={{ ...item, href: getHref(item.href) }}
                  active={isActive(item.href)}
                  collapsed={collapsed}
                />
              ))}
            </ul>
          </div>
        </nav>
      </ScrollArea>

      <Separator />

      <div className="p-3">
        <SidebarItem
          item={{ name: "Settings", href: getHref("/settings/general"), icon: Settings }}
          active={pathname.includes("/settings")}
          collapsed={collapsed}
        />
      </div>
    </motion.aside>
  );
}

export function Sidebar() {
  return (
    <Suspense fallback={<aside className="w-64 shrink-0 border-r bg-card" />}>
      <SidebarContent />
    </Suspense>
  );
}

function SidebarItem({
  item,
  active,
  collapsed,
}: {
  item: { name: string; href: string; icon: any };
  active: boolean;
  collapsed: boolean;
}) {
  const ItemContent = (
    <Link
      href={item.href}
      className={cn(
        "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200", 
        active
          ? "bg-black text-white shadow-sm"
          : "text-muted-foreground hover:bg-neutral-100 hover:text-foreground"
      )}
    >
      <item.icon className="h-4 w-4 shrink-0" />
      {!collapsed && <span>{item.name}</span>}
    </Link>
  );

  if (collapsed) {
    return (
      <li>
        <Tooltip>
          <TooltipTrigger render={ItemContent} />
          <TooltipContent side="right">{item.name}</TooltipContent>
        </Tooltip>
      </li>
    );
  }

  return <li>{ItemContent}</li>;
}
