"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Mail, MousePointerClick, Eye, FileText } from "lucide-react";

// Simple toast hook - in production use a proper toast library
const useToast = () => {
  return {
    toast: (options: { title: string; description?: string; variant?: string }) => {
      console.log("[TOAST]", options.title, options.description);
    },
  };
};

interface TimelineEvent {
  id: string;
  eventType: string;
  eventData: any;
  occurredAt: string;
  campaignId?: string;
  postId?: string;
}

interface ContactTimelineProps {
  contactId: string;
  events: TimelineEvent[];
  attribution: {
    firstTouch: any;
    lastTouch: any;
    totalEvents: number;
    campaignBreakdown: Record<string, number>;
  };
}

const eventIcons: Record<string, any> = {
  page_view: Eye,
  email_open: Mail,
  email_click: MousePointerClick,
  form_submit: FileText,
  post_engagement: Activity,
};

export function ContactTimeline({ contactId, events, attribution }: ContactTimelineProps) {
  const getEventIcon = (eventType: string) => {
    const Icon = eventIcons[eventType] || Activity;
    return <Icon className="h-4 w-4" />;
  };

  const getEventDescription = (event: TimelineEvent) => {
    switch (event.eventType) {
      case "page_view":
        return `Viewed ${event.eventData.page || "page"}`;
      case "email_open":
        return `Opened email "${event.eventData.subject || "Email"}"`;
      case "email_click":
        return `Clicked link in email`;
      case "form_submit":
        return `Submitted ${event.eventData.formName || "form"}`;
      case "post_engagement":
        return `Engaged with post on ${event.eventData.platform || "social"}`;
      default:
        return event.eventType;
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Attribution Summary</CardTitle>
          <CardDescription>
            How this contact was acquired and engaged
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">First Touch</p>
              {attribution.firstTouch ? (
                <div className="space-y-1">
                  <Badge variant="outline">{attribution.firstTouch.eventType}</Badge>
                  <p className="text-xs text-muted-foreground">
                    {new Date(attribution.firstTouch.occurredAt).toLocaleDateString()}
                  </p>
                </div>
              ) : (
                <p className="text-sm">No data</p>
              )}
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Last Touch</p>
              {attribution.lastTouch ? (
                <div className="space-y-1">
                  <Badge variant="outline">{attribution.lastTouch.eventType}</Badge>
                  <p className="text-xs text-muted-foreground">
                    {new Date(attribution.lastTouch.occurredAt).toLocaleDateString()}
                  </p>
                </div>
              ) : (
                <p className="text-sm">No data</p>
              )}
            </div>
          </div>

          <div className="pt-4 border-t">
            <p className="text-sm font-medium mb-2">
              Total Interactions: {attribution.totalEvents}
            </p>
            {Object.keys(attribution.campaignBreakdown).length > 0 && (
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Campaign breakdown:</p>
                {Object.entries(attribution.campaignBreakdown).map(([campaignId, count]) => (
                  <div key={campaignId} className="flex justify-between text-xs">
                    <span className="truncate">{campaignId}</span>
                    <span className="font-medium">{count} events</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Activity Timeline</CardTitle>
          <CardDescription>
            Recent activity for this contact
          </CardDescription>
        </CardHeader>
        <CardContent>
          {events.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">
              No activity recorded yet
            </p>
          ) : (
            <div className="space-y-4">
              {events.map((event) => (
                <div key={event.id} className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                    {getEventIcon(event.eventType)}
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium">{getEventDescription(event)}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{new Date(event.occurredAt).toLocaleString()}</span>
                      {event.campaignId && (
                        <Badge variant="secondary" className="text-xs">
                          Campaign
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
