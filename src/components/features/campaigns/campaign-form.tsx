"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const formSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  goal: z.string().optional().nullable(),
  startDate: z.string().optional().nullable(),
  endDate: z.string().optional().nullable(),
  channels: z.array(z.string()).min(1, "Select at least one channel"),
  budget: z.string().optional().nullable(),
  status: z.enum(["draft", "active", "paused", "completed"]),
});

type FormData = z.infer<typeof formSchema>;

const availableChannels = [
  { id: "twitter", label: "X (Twitter)" },
  { id: "linkedin", label: "LinkedIn" },
  { id: "instagram", label: "Instagram" },
  { id: "facebook", label: "Facebook" },
  { id: "email", label: "Email" },
];

interface CampaignFormProps {
  onSubmit: (data: FormData) => void;
  onCancel: () => void;
  defaultValues?: Partial<FormData>;
}

export function CampaignForm({ onSubmit, onCancel, defaultValues }: CampaignFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: defaultValues?.name || "",
      goal: defaultValues?.goal || null,
      startDate: defaultValues?.startDate || null,
      endDate: defaultValues?.endDate || null,
      channels: defaultValues?.channels || [],
      budget: defaultValues?.budget || null,
      status: defaultValues?.status || "draft",
    } as FormData,
  });

  const handleSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500));
      onSubmit(data);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="name">Campaign Name *</Label>
        <Input
          id="name"
          placeholder="e.g., Q4 Product Launch"
          {...form.register("name")}
        />
        {form.formState.errors.name && (
          <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="goal">Primary Goal</Label>
        <Textarea
          id="goal"
          placeholder="e.g., Generate 500 signups for our new feature"
          className="resize-none"
          {...form.register("goal")}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="startDate">Start Date</Label>
          <Input
            id="startDate"
            type="date"
            {...form.register("startDate")}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="endDate">End Date</Label>
          <Input
            id="endDate"
            type="date"
            {...form.register("endDate")}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Channels</Label>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {availableChannels.map((channel) => (
            <div key={channel.id} className="flex items-center space-x-2">
              <Checkbox
                className="rounded-md"
                id={channel.id}
                checked={form.watch("channels").includes(channel.id)}
                onCheckedChange={(checked: boolean | "indeterminate") => {
                  const current = form.watch("channels");
                  if (checked) {
                    form.setValue("channels", [...current, channel.id]);
                  } else {
                    form.setValue(
                      "channels",
                      current.filter((c: string) => c !== channel.id)
                    );
                  }
                }}
              />
              <Label htmlFor={channel.id} className="text-sm font-normal cursor-pointer">
                {channel.label}
              </Label>
            </div>
          ))}
        </div>
        {form.formState.errors.channels && (
          <p className="text-sm text-destructive">{form.formState.errors.channels.message}</p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="budget">Budget ($)</Label>
          <Input
            id="budget"
            type="number"
            placeholder="0.00"
            {...form.register("budget")}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <Select
            value={form.watch("status")}
            onValueChange={(val) => val && form.setValue("status", val as any)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="paused">Paused</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex flex-col-reverse gap-2 border-t pt-4 sm:flex-row sm:justify-end">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating..." : "Create Campaign"}
        </Button>
      </div>
    </form>
  );
}