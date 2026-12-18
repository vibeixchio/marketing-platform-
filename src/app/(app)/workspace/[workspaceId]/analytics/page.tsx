"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { OverviewCharts } from "@/components/features/analytics/overview-charts";
import { ArrowUpRight, Users, Mail, MousePointerClick, TrendingUp, Sparkles } from "lucide-react";

const stats = [
  {
    title: "Total Reach",
    value: "24.5K",
    change: "+12.3%",
    icon: Users,
  },
  {
    title: "Email Opens",
    value: "1,234",
    change: "+8.1%",
    icon: Mail,
  },
  {
    title: "Link Clicks",
    value: "892",
    change: "+23.5%",
    icon: MousePointerClick,
  },
  {
    title: "Leads Captured",
    value: "156",
    change: "+18.2%",
    icon: TrendingUp,
  },
];

export default function AnalyticsPage({
  params,
}: {
  params: Promise<{ workspaceId: string }>;
}) {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Analytics</h1>
          <p className="text-sm text-muted-foreground">
            Track your marketing performance and AI insights.
          </p>
        </div>
        <Button variant="outline">Last 30 days</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-emerald-500">{stat.change}</span> from last period
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-primary/20 bg-primary/5">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <CardTitle>AI Insights</CardTitle>
          </div>
          <CardDescription>
            Weekly summary of what worked and what to post next.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <h4 className="font-medium text-emerald-600">What worked well</h4>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>LinkedIn posts about "behind the scenes" generated 3x more engagement than average.</li>
                <li>Email campaigns sent on Tuesdays at 10 AM had a 42% open rate (vs 28% average).</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-blue-600">Recommended actions</h4>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>Schedule more carousel posts on LinkedIn for the "Q4 Product Launch" campaign.</li>
                <li>A/B test subject lines for the upcoming newsletter to improve open rates.</li>
              </ul>
            </div>
          </div>
          <Button size="sm" variant="outline" className="gap-2">
            <Sparkles className="h-4 w-4" />
            Generate full report
          </Button>
        </CardContent>
      </Card>

      <OverviewCharts />

      <Card>
        <CardHeader>
          <CardTitle>Top Performing Content</CardTitle>
          <CardDescription>Your best posts and emails this month</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { title: "Behind the scenes: How we built our analytics dashboard", channel: "LinkedIn", metric: "1,240 engagements" },
              { title: "Weekly Newsletter: 5 lessons from scaling a SaaS", channel: "Email", metric: "42% open rate" },
              { title: "Excited to announce our Q4 roadmap! 🚀", channel: "X (Twitter)", metric: "890 impressions" },
            ].map((item: any, i: number) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg border bg-card">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-md bg-muted flex items-center justify-center font-semibold text-muted-foreground">
                    {i + 1}
                  </div>
                  <div>
                    <p className="font-medium">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.channel}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-emerald-600">{item.metric}</span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}