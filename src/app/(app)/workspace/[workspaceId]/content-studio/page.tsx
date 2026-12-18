"use client";

import { ContentGenerator } from "@/components/features/content-studio/generator";

export default function ContentStudioPage() {
  return (
    <div className="min-h-full p-4 sm:p-6 lg:p-8">
      <div className="mb-6">
        <div className="mb-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[.2em] text-muted-foreground"><span className="h-1.5 w-1.5 rounded-full bg-black" /> Creative workspace</div>
        <h1 className="text-3xl font-semibold tracking-[-.06em] sm:text-4xl">Content Studio</h1>
        <p className="text-sm text-muted-foreground">
          Generate on-brand content with AI
        </p>
      </div>
      <ContentGenerator />
    </div>
  );
}
