"use client";

import { useState } from "react";
import { Plus, Copy, ExternalLink, MoreHorizontal, Users } from "lucide-react";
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

interface Form {
  id: string;
  name: string;
  submissionCount: number;
  isActive: boolean;
  hostedUrl: string;
  createdAt: Date;
}

const mockForms: Form[] = [
  {
    id: "1",
    name: "Newsletter Signup",
    submissionCount: 142,
    isActive: true,
    hostedUrl: "https://shadow.app/f/newsletter-signup",
    createdAt: new Date("2024-09-15"),
  },
  {
    id: "2",
    name: "Product Waitlist",
    submissionCount: 89,
    isActive: true,
    hostedUrl: "https://shadow.app/f/product-waitlist",
    createdAt: new Date("2024-10-20"),
  },
  {
    id: "3",
    name: "Contact Us",
    submissionCount: 24,
    isActive: false,
    hostedUrl: "https://shadow.app/f/contact-us",
    createdAt: new Date("2024-08-05"),
  },
];

export default function FormsPage({
  params,
}: {
  params: Promise<{ workspaceId: string }>;
}) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Forms</h1>
          <p className="text-sm text-muted-foreground">
            Create embeddable forms to capture leads and grow your audience.
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger
            render={<Button className="gap-2" />}
          >
            <Plus className="h-4 w-4" />
            New Form
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Form</DialogTitle>
            </DialogHeader>
            <div className="py-4 text-center text-muted-foreground">
              Form builder would go here.
              <Button className="mt-4 w-full" onClick={() => setIsDialogOpen(false)}>
                Create Form
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {mockForms.map((form) => (
          <Card key={form.id} className="group hover:border-primary/50 transition-colors">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <CardTitle className="text-base">{form.name}</CardTitle>
                <Badge variant={form.isActive ? "default" : "secondary"}>
                  {form.isActive ? "Active" : "Inactive"}
                </Badge>
              </div>
              <CardDescription>
                Created {form.createdAt.toLocaleDateString()}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="h-4 w-4" />
                <span>{form.submissionCount} submissions</span>
              </div>
              
              <div className="flex items-center gap-2 p-2 rounded-md bg-muted/50 text-xs font-mono truncate">
                <span className="flex-1 truncate">{form.hostedUrl}</span>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-6 w-6 shrink-0"
                  onClick={() => {
                        void navigator.clipboard?.writeText(form.hostedUrl).catch(() => undefined);
                      }}
                >
                  <Copy className="h-3 w-3" />
                </Button>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t">
                <Button variant="outline" size="sm" className="gap-2">
                  <ExternalLink className="h-3 w-3" />
                  Preview
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={<Button variant="ghost" size="icon" className="h-8 w-8" />}
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Edit form</DropdownMenuItem>
                    <DropdownMenuItem>View submissions</DropdownMenuItem>
                    <DropdownMenuItem>Get embed code</DropdownMenuItem>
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