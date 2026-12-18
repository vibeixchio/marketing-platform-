"use client";

import { useState } from "react";
import { CampaignList, Campaign } from "@/components/features/campaigns/campaign-list";

// Mock data - will be replaced with real data fetching
const initialCampaigns: Campaign[] = [
  {
    id: "1",
    name: "Q4 Product Launch",
    goal: "Generate 500 signups for our new feature",
    startDate: new Date("2024-10-01"),
    endDate: new Date("2024-12-31"),
    channels: ["twitter", "linkedin", "email"],
    budget: "5000.00",
    status: "active",
  },
  {
    id: "2",
    name: "Holiday Sale 2024",
    goal: "Drive holiday season revenue",
    startDate: new Date("2024-11-15"),
    endDate: new Date("2024-12-25"),
    channels: ["instagram", "facebook", "email"],
    budget: "10000.00",
    status: "active",
  },
  {
    id: "3",
    name: "Brand Awareness",
    goal: "Increase brand recognition in target market",
    startDate: new Date("2024-09-01"),
    endDate: new Date("2025-03-01"),
    channels: ["twitter", "linkedin", "instagram"],
    budget: "15000.00",
    status: "draft",
  },
];

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>(initialCampaigns);

  const handleCreate = (data: Omit<Campaign, "id">) => {
    const newCampaign: Campaign = {
      ...data,
      id: `campaign-${campaigns.length + 1}`,
    };
    setCampaigns([newCampaign, ...campaigns]);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <CampaignList campaigns={campaigns} onCreate={handleCreate} />
    </div>
  );
}