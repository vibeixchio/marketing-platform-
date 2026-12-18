"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, FileText, Mail, MousePointer2, Plus, Sparkles, Users, Zap } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const stats = [
  { title: "Total reach", value: "24.5K", change: "+12.3%", icon: Users, detail: "Across all channels" },
  { title: "Engagement", value: "8.42%", change: "+4.8%", icon: MousePointer2, detail: "Above your average" },
  { title: "Email opens", value: "1,234", change: "+8.1%", icon: Mail, detail: "From 6 campaigns" },
  { title: "Leads captured", value: "156", change: "+18.2%", icon: Zap, detail: "This month" },
];

const campaigns = [
  ["Q4 Product Launch", "12 posts scheduled", "78%"],
  ["Holiday Sale 2024", "Email + social", "64%"],
  ["Brand Awareness", "Always-on campaign", "42%"],
];

export default function DashboardPage() {
  return (
    <div className="min-h-full bg-transparent p-4 sm:p-8 lg:p-10">
      <div className="mx-auto max-w-[1500px] space-y-8">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }} className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-[.2em] text-muted-foreground"><span className="h-1.5 w-1.5 rounded-full bg-black" /> Workspace overview</div><h1 className="text-3xl font-semibold tracking-[-.07em] sm:text-5xl">Good morning, Alex.</h1><p className="mt-3 text-sm text-muted-foreground">Here&apos;s what&apos;s moving across your marketing engine.</p></div>
          <Button variant="outline" className="w-fit gap-2 rounded-full bg-white px-4"><span className="h-1.5 w-1.5 rounded-full bg-black" /> Last 30 days <ChevronDown className="h-3.5 w-3.5" /></Button>
        </motion.div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{stats.map((stat, index) => <motion.div key={stat.title} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .08, duration: .5 }} whileHover={{ y: -4 }}><Card className="group overflow-hidden rounded-2xl border-black/10 bg-white shadow-sm transition-shadow hover:shadow-xl hover:shadow-black/5"><CardHeader className="flex flex-row items-center justify-between pb-3"><CardTitle className="text-xs font-medium uppercase tracking-[.12em] text-muted-foreground">{stat.title}</CardTitle><stat.icon className="h-4 w-4 text-muted-foreground transition-transform group-hover:scale-110 group-hover:text-black" /></CardHeader><CardContent><div className="flex items-end justify-between"><div><p className="text-3xl font-semibold tracking-[-.07em]">{stat.value}</p><p className="mt-2 text-xs text-muted-foreground"><span className="font-medium text-black">{stat.change}</span> · {stat.detail}</p></div><div className="flex h-8 items-end gap-1">{[35, 50, 42, 68, 55, 78, 70].map((height, i) => <span key={i} className="w-1 rounded-full bg-black/15 transition-all group-hover:bg-black/70" style={{ height: `${height}%` }} />)}</div></div></CardContent></Card></motion.div>)}</div>

        <div className="grid gap-4 xl:grid-cols-[1.45fr_.85fr]">
          <Card className="rounded-2xl border-black/10 bg-white shadow-sm"><CardHeader className="flex flex-row items-end justify-between"><div><CardTitle className="text-xl tracking-[-.04em]">Campaign momentum</CardTitle><CardDescription className="mt-1">Your strongest channels over the last 30 days</CardDescription></div><Button variant="ghost" size="sm" className="hidden rounded-full sm:flex">View analytics <ArrowUpRight className="ml-1 h-3.5 w-3.5" /></Button></CardHeader><CardContent><div className="flex h-64 items-end gap-2 border-b border-black/10 pb-0 pt-8 sm:gap-4">{[35, 48, 42, 60, 52, 68, 61, 78, 70, 88, 82, 96].map((height, i) => <motion.div initial={{ height: 0 }} animate={{ height: `${height}%` }} transition={{ delay: .3 + i * .04, duration: .7, ease: [0.22, 1, 0.36, 1] }} key={i} className="group relative flex-1 rounded-t-md bg-black/10 hover:bg-black"><span className="absolute -top-6 left-1/2 hidden -translate-x-1/2 text-[10px] text-muted-foreground group-hover:block">{Math.round(height * 1.2)}</span></motion.div>)}</div><div className="mt-4 flex justify-between text-[10px] uppercase tracking-[.15em] text-muted-foreground"><span>Dec 01</span><span>Dec 30</span></div></CardContent></Card>

          <Card className="rounded-2xl border-black/10 bg-black text-white shadow-xl shadow-black/10"><CardHeader><div className="flex items-center justify-between"><CardTitle className="text-xl tracking-[-.04em]">Quick actions</CardTitle><Sparkles className="h-4 w-4 text-white/50" /></div><CardDescription className="text-white/45">Move an idea forward.</CardDescription></CardHeader><CardContent className="space-y-2">{[[Plus, "Create campaign"], [Sparkles, "Generate content"], [FileText, "Schedule a post"], [Users, "Import contacts"]].map(([Icon, label]) => <Button key={label as string} variant="ghost" className="h-11 w-full justify-between rounded-xl border border-white/10 px-4 text-left text-white/75 hover:bg-white hover:text-black"><span className="flex items-center gap-3"><Icon className="h-4 w-4" />{label as string}</span><ArrowUpRight className="h-3.5 w-3.5 opacity-50" /></Button>)}</CardContent></Card>
        </div>

        <Card className="rounded-2xl border-black/10 bg-white shadow-sm"><CardHeader className="flex flex-row items-end justify-between"><div><CardTitle className="text-xl tracking-[-.04em]">Active campaigns</CardTitle><CardDescription className="mt-1">A snapshot of what&apos;s shipping now.</CardDescription></div><Button variant="ghost" size="sm" className="rounded-full">See all <ArrowUpRight className="ml-1 h-3.5 w-3.5" /></Button></CardHeader><CardContent className="space-y-2">{campaigns.map(([name, detail, progress], index) => <motion.div whileHover={{ x: 4 }} key={name} className="flex items-center gap-4 rounded-xl border border-transparent p-3 transition hover:border-black/10 hover:bg-neutral-50"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-black text-xs font-semibold text-white">0{index + 1}</div><div className="min-w-0 flex-1"><div className="flex justify-between gap-4"><p className="truncate text-sm font-medium">{name}</p><span className="text-xs font-medium">{progress}</span></div><p className="mt-1 text-xs text-muted-foreground">{detail}</p><div className="mt-3 h-1 overflow-hidden rounded-full bg-neutral-100"><motion.div initial={{ width: 0 }} animate={{ width: progress }} transition={{ delay: .5 + index * .1, duration: .8 }} className="h-full rounded-full bg-black" /></div></div><ArrowUpRight className="hidden h-4 w-4 text-muted-foreground sm:block" /></motion.div>)}</CardContent></Card>
      </div>
    </div>
  );
}
