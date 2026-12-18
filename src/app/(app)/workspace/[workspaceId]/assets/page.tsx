"use client";

import { AssetGrid, Asset } from "@/components/features/assets/asset-grid";

// Mock data
const mockAssets: Asset[] = [
  {
    id: "1",
    name: "hero-image.png",
    url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=400&fit=crop",
    type: "image",
    size: 245000,
    mimeType: "image/png",
    folder: "Marketing",
    tags: ["hero", "website"],
    createdAt: new Date("2024-10-15"),
  },
  {
    id: "2",
    name: "product-demo.mp4",
    url: "",
    type: "video",
    size: 15400000,
    mimeType: "video/mp4",
    folder: "Product",
    tags: ["demo", "q4-launch"],
    createdAt: new Date("2024-11-01"),
  },
  {
    id: "3",
    name: "brand-guidelines.pdf",
    url: "",
    type: "document",
    size: 1200000,
    mimeType: "application/pdf",
    folder: "Brand",
    tags: ["guidelines", "internal"],
    createdAt: new Date("2024-09-20"),
  },
  {
    id: "4",
    name: "social-banner.jpg",
    url: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=400&fit=crop",
    type: "image",
    size: 890000,
    mimeType: "image/jpeg",
    folder: "Marketing",
    tags: ["social", "twitter"],
    createdAt: new Date("2024-11-10"),
  },
  {
    id: "5",
    name: "logo-dark.svg",
    url: "",
    type: "image",
    size: 12000,
    mimeType: "image/svg+xml",
    folder: "Brand",
    tags: ["logo", "brand"],
    createdAt: new Date("2024-08-05"),
  },
];

export default function AssetsPage({
  params,
}: {
  params: Promise<{ workspaceId: string }>;
}) {
  return (
    <div className="p-6">
      <AssetGrid assets={mockAssets} onUpload={() => console.log("Upload clicked")} />
    </div>
  );
}