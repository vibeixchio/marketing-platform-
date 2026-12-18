"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { X, Plus, Upload } from "lucide-react";
import { WebsiteImporter } from "./website-importer";

export function BrandKitForm() {
  const [brandKit, setBrandKit] = useState({
    logo: "",
    primaryColor: "#6366f1",
    secondaryColor: "#8b5cf6",
    fonts: ["Inter"],
    toneOfVoice: "",
    targetAudience: "",
    bannedWords: [] as string[],
    examplePosts: [] as string[],
  });

  const [newBannedWord, setNewBannedWord] = useState("");
  const [newExamplePost, setNewExamplePost] = useState("");

  const addBannedWord = () => {
    if (newBannedWord.trim()) {
      setBrandKit({
        ...brandKit,
        bannedWords: [...brandKit.bannedWords, newBannedWord.trim()],
      });
      setNewBannedWord("");
    }
  };

  const removeBannedWord = (index: number) => {
    setBrandKit({
      ...brandKit,
      bannedWords: brandKit.bannedWords.filter((_, i) => i !== index),
    });
  };

  const addExamplePost = () => {
    if (newExamplePost.trim()) {
      setBrandKit({
        ...brandKit,
        examplePosts: [...brandKit.examplePosts, newExamplePost.trim()],
      });
      setNewExamplePost("");
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Brand Identity</CardTitle>
          <CardDescription>
            Define your brand's visual and verbal identity
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Logo</Label>
            <div className="flex items-center gap-4">
              <div className="h-20 w-20 rounded-lg border border-dashed flex items-center justify-center">
                {brandKit.logo ? (
                  <img src={brandKit.logo} alt="Logo" className="h-full w-full object-contain" />
                ) : (
                  <Upload className="h-6 w-6 text-muted-foreground" />
                )}
              </div>
              <Button variant="outline" size="sm">Upload Logo</Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Primary Color</Label>
              <div className="flex gap-2">
                <Input
                  type="color"
                  value={brandKit.primaryColor}
                  onChange={(e) => setBrandKit({ ...brandKit, primaryColor: e.target.value })}
                  className="h-10 w-20 p-1"
                />
                <Input
                  value={brandKit.primaryColor}
                  onChange={(e) => setBrandKit({ ...brandKit, primaryColor: e.target.value })}
                  className="flex-1"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Secondary Color</Label>
              <div className="flex gap-2">
                <Input
                  type="color"
                  value={brandKit.secondaryColor}
                  onChange={(e) => setBrandKit({ ...brandKit, secondaryColor: e.target.value })}
                  className="h-10 w-20 p-1"
                />
                <Input
                  value={brandKit.secondaryColor}
                  onChange={(e) => setBrandKit({ ...brandKit, secondaryColor: e.target.value })}
                  className="flex-1"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Brand Voice</CardTitle>
          <CardDescription>
            Tell AI how to write for your brand
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Tone of Voice</Label>
            <Textarea
              placeholder="Professional yet approachable. Clear, concise, and confident..."
              value={brandKit.toneOfVoice}
              onChange={(e) => setBrandKit({ ...brandKit, toneOfVoice: e.target.value })}
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label>Target Audience</Label>
            <Textarea
              placeholder="Startup founders, solo entrepreneurs, and small marketing teams..."
              value={brandKit.targetAudience}
              onChange={(e) => setBrandKit({ ...brandKit, targetAudience: e.target.value })}
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label>Banned Words</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Add word to avoid..."
                value={newBannedWord}
                onChange={(e) => setNewBannedWord(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addBannedWord()}
              />
              <Button onClick={addBannedWord} size="icon">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {brandKit.bannedWords.map((word, index) => (
                <Badge key={index} variant="secondary" className="gap-1">
                  {word}
                  <button onClick={() => removeBannedWord(index)}>
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Example Posts</Label>
            <div className="space-y-2">
              <Textarea
                placeholder="Paste an example of your best-performing content..."
                value={newExamplePost}
                onChange={(e) => setNewExamplePost(e.target.value)}
                rows={2}
              />
              <Button onClick={addExamplePost} variant="outline" size="sm">
                Add Example
              </Button>
            </div>
            <div className="space-y-2 mt-2">
              {brandKit.examplePosts.map((post, index) => (
                <Card key={index} className="p-3">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm flex-1">{post}</p>
                    <button onClick={() => removeBannedWord(index)}>
                      <X className="h-4 w-4 text-muted-foreground" />
                    </button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Import from Website</CardTitle>
          <CardDescription>
            Automatically extract brand information from your website
          </CardDescription>
        </CardHeader>
        <CardContent>
          <WebsiteImporter />
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button size="lg">Save Brand Kit</Button>
      </div>
    </div>
  );
}
