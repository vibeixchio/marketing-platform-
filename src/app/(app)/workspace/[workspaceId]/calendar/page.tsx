"use client";

import { useState } from "react";
import { CalendarView, CalendarPost } from "@/components/features/calendar/calendar-view";
import { addDays } from "date-fns";

// Mock data
const initialPosts: CalendarPost[] = [
  {
    id: "1",
    title: "Excited to announce our Q4 roadmap! 🚀",
    date: addDays(new Date(), 1),
    channel: "twitter",
    status: "scheduled",
    campaignId: "1",
  },
  {
    id: "2",
    title: "Behind the scenes: How we built our analytics dashboard",
    date: addDays(new Date(), 2),
    channel: "linkedin",
    status: "draft",
    campaignId: "1",
  },
  {
    id: "3",
    title: "Customer spotlight: How @startupXYZ increased conversions",
    date: addDays(new Date(), 3),
    channel: "instagram",
    status: "scheduled",
    campaignId: "2",
  },
  {
    id: "4",
    title: "Weekly Newsletter: 5 lessons from scaling a SaaS",
    date: addDays(new Date(), 5),
    channel: "email",
    status: "scheduled",
    campaignId: "3",
  },
  {
    id: "5",
    title: "Hot take: Most marketing tools are overengineered.",
    date: addDays(new Date(), -2),
    channel: "twitter",
    status: "published",
    campaignId: "3",
  },
];

export default function CalendarPage({
  params,
}: {
  params: Promise<{ workspaceId: string }>;
}) {
  const [posts, setPosts] = useState<CalendarPost[]>(initialPosts);

  const handleCreatePost = (date: Date) => {
    const newPost: CalendarPost = {
      id: `post-${posts.length + 1}`,
      title: "New scheduled post",
      date,
      channel: "twitter",
      status: "draft",
    };
    setPosts([...posts, newPost]);
  };

  return (
    <div className="p-6">
      <CalendarView posts={posts} onCreatePost={handleCreatePost} />
    </div>
  );
}