"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sparkles, Loader2 } from "lucide-react";

// Simple toast hook - in production use a proper toast library
const useToast = () => {
  return {
    toast: (options: { title: string; description?: string; variant?: string }) => {
      console.log("[TOAST]", options.title, options.description);
    },
  };
};

interface Insight {
  type: "platform_performance" | "content_theme" | "timing" | "format";
  description: string;
  confidence: number;
  data: Record<string, any>;
}

interface InsightsActionsButtonProps {
  workspaceId: string;
  insight: Insight;
  campaignId?: string;
  onPostsCreated?: (count: number) => void;
}

export function InsightsActionsButton({
  workspaceId,
  insight,
  campaignId,
  onPostsCreated,
}: InsightsActionsButtonProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    setIsGenerating(true);

    try {
      const response = await fetch("/api/v1/agents/insights-to-actions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer mock-token",
        },
        body: JSON.stringify({
          workspaceId,
          insight,
          campaignId,
          count: 3,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate content");
      }

      const data = await response.json();

      toast({
        title: "Content Generated",
        description: `Created ${data.postsCreated} draft posts from your insight`,
      });

      onPostsCreated?.(data.postsCreated);
    } catch (error) {
      toast({
        title: "Generation Failed",
        description: "Unable to create content from this insight",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Button
      onClick={handleGenerate}
      disabled={isGenerating}
      size="sm"
      className="gap-2"
    >
      {isGenerating ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Sparkles className="h-4 w-4" />
          Create Draft Posts
        </>
      )}
    </Button>
  );
}
