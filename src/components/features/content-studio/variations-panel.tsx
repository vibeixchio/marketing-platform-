"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Copy, Check } from "lucide-react";
import { useState } from "react";

interface VariationsPanelProps {
  variations: string[];
}

export function VariationsPanel({ variations }: VariationsPanelProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  if (variations.length === 0) {
    return (
      <div className="rounded-lg border border-dashed p-8 text-center">
        <p className="text-sm text-muted-foreground">
          Generate content to see variations here
        </p>
      </div>
    );
  }

  const handleCopy = (index: number, text: string) => {
    void navigator.clipboard?.writeText(text).catch(() => undefined);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-3">
      {variations.map((variation, index) => (
        <Card key={index} className="p-4">
          <div className="flex items-start justify-between gap-4">
            <p className="text-sm whitespace-pre-wrap flex-1">{variation}</p>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleCopy(index, variation)}
            >
              {copiedIndex === index ? (
                <Check className="h-4 w-4 text-emerald-500" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
}
