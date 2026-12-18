"use client";

import { useState } from "react";
import { Plus, Copy, ExternalLink, MoreHorizontal, Eye, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface LandingPage {
  id: string;
  name: string;
  template: string;
  isPublished: boolean;
  viewCount: number;
  conversionCount: number;
  publishedUrl: string | null;
  createdAt: Date;
}

const mockPages: LandingPage[] = [
  {
    id: "1",
    name: "Q4 Product Launch",
    template: "Modern SaaS",
    isPublished: true,
    viewCount: 1240,
    conversionCount: 89,
    publishedUrl: "https://shadow.app/p/q4-launch",
    createdAt: new Date("2024-10-01"),
  },
  {
    id: "2",
    name: "Webinar Registration",
    template: "Event Focus",
    isPublished: true,
    viewCount: 450,
    conversionCount: 112,
    publishedUrl: "https://shadow.app/p/webinar-reg",
    createdAt: new Date("2024-11-05"),
  },
  {
    id: "3",
    name: "Holiday Sale",
    template: "Promotional",
    isPublished: false,
    viewCount: 0,
    conversionCount: 0,
    publishedUrl: null,
    createdAt: new Date("2024-11-15"),
  },
];

export default function LandingPagesPage({
  params,
}: {
  params: Promise<{ workspaceId: string }>;
}) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <div className="min-h-full space-y-6 p-4 sm:p-6 lg:p-8">
      <div className="flex items-center justify-between">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[.2em] text-muted-foreground"><span className="h-1.5 w-1.5 rounded-full bg-black" /> Conversion studio</div>
          <h1 className="text-3xl font-semibold tracking-[-.06em] sm:text-4xl">Landing Pages</h1>
          <p className="text-sm text-muted-foreground">
            Build high-converting landing pages with AI-generated copy.
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger render={<Button className="gap-2" />}>
            <Sparkles className="h-4 w-4" />
            Create with AI
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Create Landing Page</DialogTitle>
            </DialogHeader>
            <div className="py-4 space-y-4">
              <p className="text-sm text-muted-foreground">
                Describe your landing page and our AI will generate the copy and select the best template.
              </p>
              <div className="space-y-2">
                <textarea 
                  className="w-full min-h-[100px] rounded-md border bg-background px-3 py-2 text-sm"
                  placeholder="e.g., A landing page for our new AI marketing tool targeting solo founders..."
                />
              </div>
              <Button className="w-full gap-2">
                <Sparkles className="h-4 w-4" />
                Generate Page
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {mockPages.map((page) => (
          <Card key={page.id} className="group hover:border-primary/50 transition-colors">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <CardTitle className="text-base">{page.name}</CardTitle>
                <Badge variant={page.isPublished ? "default" : "secondary"}>
                  {page.isPublished ? "Published" : "Draft"}
                </Badge>
              </div>
              <CardDescription>
                Template: {page.template}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Views</p>
                  <p className="font-semibold">{page.viewCount.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Conversions</p>
                  <p className="font-semibold">{page.conversionCount.toLocaleString()}</p>
                </div>
              </div>
              
              {page.publishedUrl && (
                <div className="flex items-center gap-2 p-2 rounded-md bg-muted/50 text-xs font-mono truncate">
                  <span className="flex-1 truncate">{page.publishedUrl}</span>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-6 w-6 shrink-0"
                    onClick={() => {
                      void navigator.clipboard?.writeText(page.publishedUrl!).catch(() => undefined);
                    }}
                  >
                    <Copy className="h-3 w-3" />
                  </Button>
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-2 border-t">
                <Button variant="outline" size="sm" className="gap-2">
                  <Eye className="h-3 w-3" />
                  Preview
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger render={<Button variant="ghost" size="icon" className="h-8 w-8" />}>
                    <MoreHorizontal className="h-4 w-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Edit page</DropdownMenuItem>
                    <DropdownMenuItem>View analytics</DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}