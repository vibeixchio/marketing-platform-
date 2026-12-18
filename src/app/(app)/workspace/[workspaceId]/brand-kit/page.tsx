"use client";

import { BrandKitForm } from "@/components/features/brand-kit/brand-form";

export default function BrandKitPage() {
  return (
    <div className="max-w-4xl p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight">Brand Kit</h1>
        <p className="text-sm text-muted-foreground">
          Define your brand identity for consistent AI-generated content
        </p>
      </div>
      <BrandKitForm />
    </div>
  );
}
