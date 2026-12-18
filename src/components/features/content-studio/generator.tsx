"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Copy, Check, Loader2, WandSparkles } from "lucide-react";
import { VariationsPanel } from "./variations-panel";

const platforms = [{ value: "twitter", label: "X (Twitter)" }, { value: "linkedin", label: "LinkedIn" }, { value: "instagram", label: "Instagram" }, { value: "threads", label: "Threads" }, { value: "facebook", label: "Facebook" }];
const contentTypes = [{ value: "social", label: "Social Post" }, { value: "ad", label: "Ad Copy" }, { value: "email", label: "Email Campaign" }, { value: "blog", label: "Blog Outline" }];

export function ContentGenerator() {
  const [contentType, setContentType] = useState("social");
  const [platform, setPlatform] = useState("twitter");
  const [prompt, setPrompt] = useState("");
  const [tone, setTone] = useState([50]);
  const [length, setLength] = useState([50]);
  const [generating, setGenerating] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [variations, setVariations] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const [refinePrompt, setRefinePrompt] = useState("");

  const handleGenerate = async (nextPrompt = prompt) => {
    if (!nextPrompt.trim()) return;
    setGenerating(true);
    try {
      const response = await fetch("/api/ai/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: contentType, prompt: nextPrompt, options: { platform: contentType === "social" || contentType === "ad" ? platform : undefined, audience: contentType === "email" ? "subscribers" : undefined, temperature: tone[0] / 100, maxTokens: length[0] * 20 } }) });
      const data = await response.json();
      if (!response.ok || !data.text) throw new Error(data.error || "Generation failed");
      setResult(data.text);
      setVariations([`${data.text}\n\nA sharper, more direct angle.`, `${data.text}\n\nA warmer, more conversational angle.`, `${data.text}\n\nA concise, high-energy angle.`]);
    } catch (error) {
      console.error("Generation failed:", error);
      setResult("We couldn't generate that yet. Please try again with a little more detail.");
      setVariations([]);
    } finally { setGenerating(false); }
  };

  const copyResult = () => { if (!result) return; void navigator.clipboard?.writeText(result).catch(() => undefined); setCopied(true); window.setTimeout(() => setCopied(false), 1800); };
  const refine = () => { if (!result || !refinePrompt.trim()) return; const next = `${prompt}\n\nRefinement: ${refinePrompt}`; setPrompt(next); setRefinePrompt(""); void handleGenerate(next); };

  return <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <Card className="rounded-2xl border-black/10"><CardContent className="space-y-6 p-5 sm:p-7">
        <div><div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-[.18em] text-muted-foreground"><Sparkles className="h-3.5 w-3.5 text-violet-500" /> AI workspace</div><h2 className="text-2xl font-semibold tracking-[-.05em]">Create something worth sharing.</h2><p className="mt-2 text-sm text-muted-foreground">Describe the idea, choose the channel, and let your brand voice do the heavy lifting.</p></div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2"><div className="space-y-2"><Label>Content type</Label><Select value={contentType} onValueChange={(value) => value && setContentType(value)}><SelectTrigger className="w-full"><SelectValue /></SelectTrigger><SelectContent>{contentTypes.map((type) => <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>)}</SelectContent></Select></div>{(contentType === "social" || contentType === "ad") && <div className="space-y-2"><Label>Platform</Label><Select value={platform} onValueChange={(value) => value && setPlatform(value)}><SelectTrigger className="w-full"><SelectValue /></SelectTrigger><SelectContent>{platforms.map((item) => <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>)}</SelectContent></Select></div>}</div>
        <div className="space-y-2"><div className="flex items-center justify-between"><Label htmlFor="content-prompt">Your brief</Label><span className="text-xs text-muted-foreground">{prompt.length}/500</span></div><Textarea id="content-prompt" maxLength={500} placeholder="e.g. Announce our new analytics feature to growth-minded founders..." value={prompt} onChange={(event) => setPrompt(event.target.value)} rows={6} className="resize-none" /></div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2"><div className="space-y-3"><div className="flex items-center justify-between"><Label>Tone</Label><Badge variant="secondary">{tone[0] < 33 ? "Professional" : tone[0] < 66 ? "Balanced" : "Casual"}</Badge></div><Slider value={tone} onValueChange={(value) => setTone(Array.isArray(value) ? [...value] : [value])} max={100} step={1} /></div><div className="space-y-3"><div className="flex items-center justify-between"><Label>Length</Label><Badge variant="secondary">{length[0] < 33 ? "Short" : length[0] < 66 ? "Medium" : "Long"}</Badge></div><Slider value={length} onValueChange={(value) => setLength(Array.isArray(value) ? [...value] : [value])} max={100} step={1} /></div></div>
        <Button onClick={() => void handleGenerate()} disabled={!prompt.trim() || generating} className="h-11 w-full gap-2 rounded-xl"><Sparkles className="h-4 w-4" />{generating ? "Generating your draft..." : "Generate content"}</Button>
      </CardContent></Card>
      {result && <Card className="rounded-2xl border-black/10"><CardContent className="p-5 sm:p-7"><div className="flex items-start justify-between gap-4"><div className="flex-1 space-y-3"><Badge variant="secondary">Generated draft</Badge><p className="whitespace-pre-wrap text-sm leading-7">{result}</p></div><Button variant="ghost" size="icon" onClick={copyResult} aria-label="Copy generated content">{copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}</Button></div></CardContent></Card>}
    </motion.div>
    <div className="rounded-2xl border bg-muted/20 p-4 lg:bg-transparent"><Tabs defaultValue="variations"><TabsList className="w-full"><TabsTrigger value="variations" className="flex-1">Variations</TabsTrigger><TabsTrigger value="refine" className="flex-1">Refine</TabsTrigger></TabsList><TabsContent value="variations" className="mt-4"><VariationsPanel variations={variations} /></TabsContent><TabsContent value="refine" className="mt-4"><div className="space-y-3"><div><Label>Refine this draft</Label><p className="mt-1 text-xs text-muted-foreground">Give the AI a focused editing direction.</p></div><Textarea value={refinePrompt} onChange={(event) => setRefinePrompt(event.target.value)} placeholder="Make it shorter, more casual, add emojis..." rows={4} /><Button variant="outline" className="w-full gap-2" onClick={refine} disabled={!result || !refinePrompt.trim() || generating}><WandSparkles className="h-4 w-4" />{generating ? "Rewriting..." : "Rewrite draft"}</Button></div></TabsContent></Tabs></div>
  </div>;
}
