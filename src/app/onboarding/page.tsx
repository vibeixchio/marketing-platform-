"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const industries = [
  "SaaS",
  "E-commerce",
  "Agency",
  "Consulting",
  "Education",
  "Healthcare",
  "Finance",
  "Other",
];

const goals = [
  "Increase brand awareness",
  "Generate leads",
  "Drive sales",
  "Build community",
  "Launch a product",
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    companyName: "",
    websiteUrl: "",
    industry: "",
    goal: "",
  });

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Persist the selected workspace locally until the server workspace API is connected.
      const workspaceId = process.env.NEXT_PUBLIC_DEFAULT_WORKSPACE_ID ?? "00000000-0000-0000-0000-000000000001";
      localStorage.setItem("shadow_workspace_id", workspaceId);
      router.push(`/workspace/${workspaceId}/dashboard`);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Set up your workspace</CardTitle>
          <CardDescription>
            Step {step} of 3
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {step === 1 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="company">Company Name</Label>
                <Input
                  id="company"
                  placeholder="Acme Inc"
                  value={data.companyName}
                  onChange={(e) => setData({ ...data, companyName: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="website">Website URL</Label>
                <Input
                  id="website"
                  placeholder="https://acme.com"
                  value={data.websiteUrl}
                  onChange={(e) => setData({ ...data, websiteUrl: e.target.value })}
                />
              </div>
            </>
          )}

          {step === 2 && (
            <div className="space-y-2">
              <Label>Industry</Label>
              <Select
                value={data.industry}
                onValueChange={(value) => setData({ ...data, industry: value || "" })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select your industry" />
                </SelectTrigger>
                <SelectContent>
                  {industries.map((industry) => (
                    <SelectItem key={industry} value={industry.toLowerCase()}>
                      {industry}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-2">
              <Label>Primary Goal</Label>
              <Select
                value={data.goal}
                onValueChange={(value) => setData({ ...data, goal: value || "" })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select your primary goal" />
                </SelectTrigger>
                <SelectContent>
                  {goals.map((goal) => (
                    <SelectItem key={goal} value={goal.toLowerCase()}>
                      {goal}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-between">
          {step > 1 && (
            <Button variant="outline" onClick={() => setStep(step - 1)}>
              Back
            </Button>
          )}
          <Button onClick={handleNext} className={step === 1 ? "w-full" : ""}>
            {step === 3 ? "Complete Setup" : "Continue"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
