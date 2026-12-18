"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Sparkles } from "lucide-react";

export function WebsiteImporter() {
  const [url, setUrl] = useState("");
  const [importing, setImporting] = useState(false);

  const handleImport = async () => {
    if (!url) return;

    setImporting(true);
    try {
      // In production, this would scrape the website and use AI to extract brand info
      await new Promise((resolve) => setTimeout(resolve, 2000));
      console.log("Imported from:", url);
    } catch (error) {
      console.error("Import failed:", error);
    } finally {
      setImporting(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Website URL</Label>
        <div className="flex gap-2">
          <Input
            placeholder="https://yourcompany.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <Button onClick={handleImport} disabled={!url || importing}>
            {importing ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Importing...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Import
              </>
            )}
          </Button>
        </div>
      </div>
      <p className="text-xs text-muted-foreground">
        We'll analyze your website to extract your brand voice, colors, and messaging
      </p>
    </div>
  );
}
