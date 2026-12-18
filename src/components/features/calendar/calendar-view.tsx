"use client";

import { Suspense, useState } from "react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from "date-fns";
import { ChevronLeft, ChevronRight, Plus, Calendar as CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export interface CalendarPost {
  id: string;
  title: string;
  date: Date;
  channel: string;
  status: "draft" | "scheduled" | "published" | "failed";
  campaignId?: string;
}

interface CalendarViewProps {
  posts: CalendarPost[];
  onCreatePost?: (date: Date) => void;
}

const channelColors: Record<string, string> = {
  twitter: "bg-sky-500",
  linkedin: "bg-blue-600",
  instagram: "bg-pink-500",
  facebook: "bg-indigo-500",
  email: "bg-emerald-500",
};

const statusColors: Record<string, string> = {
  draft: "border-zinc-400 text-zinc-600",
  scheduled: "border-blue-400 text-blue-600 bg-blue-50",
  published: "border-emerald-400 text-emerald-600 bg-emerald-50",
  failed: "border-red-400 text-red-600 bg-red-50",
};

function CalendarViewContent({ posts, onCreatePost }: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(() => new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // Pad the beginning of the month with empty cells to align with the correct day of the week
  const startDay = monthStart.getDay();
  const paddedDays: (Date | null)[] = [...Array.from({ length: startDay }, () => null as null), ...days];

  const getPostsForDay = (date: Date) => {
    return posts.filter((post) => isSameDay(post.date, date));
  };

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-semibold tracking-tight">
            {format(currentDate, "MMMM yyyy")}
          </h2>
          <div className="flex items-center gap-1">
            <Button variant="outline" size="icon" onClick={prevMonth}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={nextMonth}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <Dialog open={!!selectedDate} onOpenChange={(open) => !open && setSelectedDate(null)}>
          <DialogTrigger render={<Button className="gap-2" />}>
            <Plus className="h-4 w-4" />
            Schedule Post
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Schedule for {selectedDate ? format(selectedDate, "MMMM d, yyyy") : ""}</DialogTitle>
            </DialogHeader>
            <div className="py-4 text-center text-muted-foreground">
              Post composer would go here.
              <Button 
                className="mt-4 w-full" 
                onClick={() => {
                  onCreatePost?.(selectedDate!);
                  setSelectedDate(null);
                }}
              >
                Create Post
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="grid grid-cols-7 border-b">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div key={day} className="p-3 text-center text-sm font-medium text-muted-foreground border-r last:border-r-0">
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 auto-rows-fr">
            {paddedDays.map((day, index) => {
              if (!day) {
                return <div key={`empty-${index}`} className="min-h-[120px] border-b border-r bg-muted/20 last:border-r-0" />;
              }

              const isToday = isSameDay(day, new Date());
              const isCurrentMonth = isSameMonth(day, currentDate);
              const dayPosts = getPostsForDay(day);

              return (
                <div
                  key={day.toISOString()}
                  className={`min-h-[120px] border-b border-r p-2 transition-colors last:border-r-0 hover:bg-muted/30 cursor-pointer ${
                    !isCurrentMonth ? "bg-muted/10 text-muted-foreground" : ""
                  }`}
                  onClick={() => setSelectedDate(day)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full text-sm ${
                        isToday ? "bg-primary text-primary-foreground font-semibold" : ""
                      }`}
                    >
                      {format(day, "d")}
                    </span>
                    {dayPosts.length > 0 && (
                      <Badge variant="secondary" className="text-xs">
                        {dayPosts.length}
                      </Badge>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    {dayPosts.slice(0, 3).map((post: any) => (
                      <div
                        key={post.id}
                        className={`rounded-md border px-2 py-1 text-xs ${statusColors[post.status]}`}
                      >
                        <div className="flex items-center gap-1.5 mb-1">
                          <span className={`h-1.5 w-1.5 rounded-full ${channelColors[post.channel] || "bg-zinc-400"}`} />
                          <span className="capitalize font-medium">{post.channel}</span>
                        </div>
                        <p className="line-clamp-2 leading-tight">{post.title}</p>
                      </div>
                    ))}
                    {dayPosts.length > 3 && (
                      <p className="text-xs text-muted-foreground pl-2">+{dayPosts.length - 3} more</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-sky-500" />
          <span>X (Twitter)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-blue-600" />
          <span>LinkedIn</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-pink-500" />
          <span>Instagram</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-emerald-500" />
          <span>Email</span>
        </div>
      </div>
    </div>
  );
}

export function CalendarView(props: CalendarViewProps) {
  return (
    <Suspense fallback={<div className="h-96 animate-pulse rounded-xl bg-muted/40" />}>
      <CalendarViewContent {...props} />
    </Suspense>
  );
}