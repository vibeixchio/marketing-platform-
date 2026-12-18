"use client";

import { Suspense, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { useCmdkStore } from "@/stores/cmdk-store";
import {
  LayoutDashboard,
  Megaphone,
  Sparkles,
  Calendar,
  Mail,
  BarChart3,
  Settings,
  Plus,
} from "lucide-react";

interface CmdkItem {
  name: string;
  icon: any;
  shortcut?: string;
  href: string;
}

function CmdkContent() {
  const { open, setOpen } = useCmdkStore();
  const pathname = usePathname();
  const router = useRouter();

  const workspaceMatch = pathname.match(/\/workspace\/([^/]+)/);
  const workspaceId = workspaceMatch ? workspaceMatch[1] : "default";
  const getHref = (href: string) => `/workspace/${workspaceId}${href}`;

  const actions: { group: string; items: CmdkItem[] }[] = [
    {
      group: "Navigate",
      items: [
        { name: "Dashboard", icon: LayoutDashboard, shortcut: "G D", href: getHref("/dashboard") },
        { name: "Campaigns", icon: Megaphone, shortcut: "G C", href: getHref("/campaigns") },
        { name: "Content Studio", icon: Sparkles, shortcut: "G S", href: getHref("/content-studio") },
        { name: "Calendar", icon: Calendar, shortcut: "G L", href: getHref("/calendar") },
        { name: "Email", icon: Mail, shortcut: "G E", href: getHref("/email/contacts") },
        { name: "Analytics", icon: BarChart3, shortcut: "G A", href: getHref("/analytics") },
        { name: "Settings", icon: Settings, shortcut: "G S", href: getHref("/settings/general") },
      ],
    },
    {
      group: "Create",
      items: [
        { name: "New Campaign", icon: Plus, href: getHref("/campaigns") },
        { name: "Generate Content", icon: Sparkles, href: getHref("/content-studio") },
        { name: "Schedule Post", icon: Calendar, href: getHref("/calendar") },
        { name: "Send Email", icon: Mail, href: getHref("/email/contacts") },
      ],
    },
  ];

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [setOpen]);

  const handleSelect = (href: string) => {
    router.push(href);
    setOpen(false);
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        {actions.map((group) => (
          <div key={group.group}>
            <CommandGroup heading={group.group}>
              {group.items.map((item) => (
                <CommandItem key={item.name} onSelect={() => handleSelect(item.href)}>
                  <item.icon className="mr-2 h-4 w-4" />
                  <span>{item.name}</span>
                  {item.shortcut && (
                    <kbd className="ml-auto pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
                      {item.shortcut}
                    </kbd>
                  )}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandSeparator />
          </div>
        ))}
      </CommandList>
    </CommandDialog>
  );
}

export function Cmdk() {
  return (
    <Suspense fallback={null}>
      <CmdkContent />
    </Suspense>
  );
}
