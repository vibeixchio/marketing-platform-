"use client";

import { Check, ChevronsUpDown, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Workspace {
  id: string;
  name: string;
  slug: string;
}

// Mock data - replace with real data from context/store
const workspaces: Workspace[] = [
  { id: "1", name: "Acme Inc", slug: "acme" },
  { id: "2", name: "Personal", slug: "personal" },
];

export function WorkspaceSwitcher() {
  const currentWorkspace = workspaces[0];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" className="h-10 gap-2 rounded-xl border border-border/60 bg-background/70 px-3 shadow-sm hover:bg-muted/80" />}
      >
          <Avatar className="h-6 w-6">
            <AvatarImage />
            <AvatarFallback className="text-xs">
              {currentWorkspace.name.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <span className="font-medium">{currentWorkspace.name}</span>
          <ChevronsUpDown className="h-4 w-4 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        {workspaces.map((workspace) => (
          <DropdownMenuItem
            key={workspace.id}
            className="gap-2"
          >
            <Avatar className="h-6 w-6">
              <AvatarFallback className="text-xs">
                {workspace.name.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <span className="flex-1">{workspace.name}</span>
            {workspace.id === currentWorkspace.id && (
              <Check className="h-4 w-4" />
            )}
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem className="gap-2">
          <Plus className="h-4 w-4" />
          <span>New workspace</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
