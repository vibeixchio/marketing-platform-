"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Trophy, TrendingUp, Mail } from "lucide-react";

interface ABTestResult {
  variantId: string;
  subject: string;
  sentCount: number;
  openCount: number;
  clickCount: number;
  openRate: number;
  clickRate: number;
}

interface ABTestResultsProps {
  results: ABTestResult[];
  winnerId?: string;
  winnerCriteria: "opens" | "clicks";
  onSendWinner?: () => void;
}

export function ABTestResults({
  results,
  winnerId,
  winnerCriteria,
  onSendWinner,
}: ABTestResultsProps) {
  const sortedResults = [...results].sort((a, b) => {
    const metricA = winnerCriteria === "opens" ? a.openRate : a.clickRate;
    const metricB = winnerCriteria === "opens" ? b.openRate : b.clickRate;
    return metricB - metricA;
  });

  const winner = sortedResults[0];

  return (
    <div className="space-y-6">
      <Card className="border-primary/20 bg-primary/5">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-primary" />
            <CardTitle>Winner Selected</CardTitle>
          </div>
          <CardDescription>
            Best performing subject line based on {winnerCriteria === "opens" ? "open rate" : "click rate"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-semibold text-lg">{winner.subject}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Sent to {winner.sentCount} contacts
                </p>
              </div>
              <Badge variant="default" className="text-sm px-3 py-1">
                Winner
              </Badge>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t">
              <div>
                <p className="text-2xl font-bold">{winner.openRate.toFixed(1)}%</p>
                <p className="text-xs text-muted-foreground">Open Rate</p>
              </div>
              <div>
                <p className="text-2xl font-bold">{winner.clickRate.toFixed(1)}%</p>
                <p className="text-xs text-muted-foreground">Click Rate</p>
              </div>
              <div>
                <p className="text-2xl font-bold">{winner.openCount + winner.clickCount}</p>
                <p className="text-xs text-muted-foreground">Total Engagement</p>
              </div>
            </div>

            {onSendWinner && (
              <Button onClick={onSendWinner} className="w-full gap-2">
                <Mail className="h-4 w-4" />
                Send Winner to Remaining Audience
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h3 className="font-semibold">All Variants</h3>
        {sortedResults.map((result, index) => (
          <Card key={result.variantId} className={index === 0 ? "border-primary/50" : ""}>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center font-semibold">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium">{result.subject}</p>
                    <p className="text-sm text-muted-foreground">
                      Sent to {result.sentCount} contacts
                    </p>
                  </div>
                </div>
                {index === 0 && (
                  <Badge variant="default" className="gap-1">
                    <Trophy className="h-3 w-3" />
                    Winner
                  </Badge>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Open Rate</span>
                    <span className="text-sm font-medium">{result.openRate.toFixed(1)}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 transition-all"
                      style={{ width: `${Math.min(result.openRate, 100)}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {result.openCount} opens
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Click Rate</span>
                    <span className="text-sm font-medium">{result.clickRate.toFixed(1)}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 transition-all"
                      style={{ width: `${Math.min(result.clickRate, 100)}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {result.clickCount} clicks
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

