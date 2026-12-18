"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Trash2, Sparkles } from "lucide-react";

interface ABTestVariant {
  subject: string;
  content: any;
}

interface ABTestConfigProps {
  emailCampaignId: string;
  onSave: (config: {
    variants: ABTestVariant[];
    testSizePercent: number;
    winnerCriteria: "opens" | "clicks";
    waitTimeHours: number;
  }) => void;
  onCancel: () => void;
}

export function ABTestConfig({ emailCampaignId, onSave, onCancel }: ABTestConfigProps) {
  const [variants, setVariants] = useState<ABTestVariant[]>([
    { subject: "", content: null },
    { subject: "", content: null },
  ]);
  const [testSizePercent, setTestSizePercent] = useState([20]);
  const [winnerCriteria, setWinnerCriteria] = useState<"opens" | "clicks">("opens");
  const [waitTimeHours, setWaitTimeHours] = useState([4]);

  const addVariant = () => {
    if (variants.length < 3) {
      setVariants([...variants, { subject: "", content: null }]);
    }
  };

  const removeVariant = (index: number) => {
    if (variants.length > 2) {
      setVariants(variants.filter((_, i) => i !== index));
    }
  };

  const updateVariant = (index: number, field: keyof ABTestVariant, value: any) => {
    const updated = [...variants];
    updated[index] = { ...updated[index], [field]: value };
    setVariants(updated);
  };

  const handleSave = () => {
    if (variants.some((v) => !v.subject.trim())) {
      alert("All variants must have a subject line");
      return;
    }

    onSave({
      variants,
      testSizePercent: testSizePercent[0],
      winnerCriteria,
      waitTimeHours: waitTimeHours[0],
    });
  };

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5" />
          A/B Test Configuration
        </CardTitle>
        <CardDescription>
          Test different subject lines to optimize open rates
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label>Subject Line Variants</Label>
            {variants.length < 3 && (
              <Button variant="outline" size="sm" onClick={addVariant} className="gap-2">
                <Plus className="h-4 w-4" />
                Add Variant
              </Button>
            )}
          </div>

          {variants.map((variant, index) => (
            <div key={index} className="flex items-start gap-2">
              <div className="flex-1 space-y-2">
                <Label htmlFor={`variant-${index}`} className="text-xs">
                  Variant {index + 1}
                </Label>
                <Input
                  id={`variant-${index}`}
                  placeholder={`Subject line ${index + 1}`}
                  value={variant.subject}
                  onChange={(e) => updateVariant(index, "subject", e.target.value)}
                />
              </div>
              {variants.length > 2 && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeVariant(index)}
                  className="mt-6"
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              )}
            </div>
          ))}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label>Test Size</Label>
            <span className="text-sm text-muted-foreground">{testSizePercent[0]}% of audience</span>
          </div>
          <Slider
            value={testSizePercent}
            onValueChange={(val) => setTestSizePercent(Array.isArray(val) ? val : [val])}
            min={10}
            max={50}
            step={5}
          />
          <p className="text-xs text-muted-foreground">
            {testSizePercent[0]}% will receive test variants, winner sent to remaining {100 - testSizePercent[0]}%
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="criteria">Winner Criteria</Label>
          <Select value={winnerCriteria} onValueChange={(v) => setWinnerCriteria(v as any)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="opens">Open Rate</SelectItem>
              <SelectItem value="clicks">Click Rate</SelectItem>
            </SelectContent>
          </Select>
          <p className="text-xs text-muted-foreground">
            Winner will be selected based on {winnerCriteria === "opens" ? "highest open rate" : "highest click rate"}
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label>Wait Time</Label>
            <span className="text-sm text-muted-foreground">{waitTimeHours[0]} hours</span>
          </div>
          <Slider
            value={waitTimeHours}
            onValueChange={(val) => setWaitTimeHours(Array.isArray(val) ? val : [val])}
            min={2}
            max={24}
            step={2}
          />
          <p className="text-xs text-muted-foreground">
            Wait {waitTimeHours[0]} hours before selecting winner
          </p>
        </div>

        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Create A/B Test</Button>
        </div>
      </CardContent>
    </Card>
  );
}

