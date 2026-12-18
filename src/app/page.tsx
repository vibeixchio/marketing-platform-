"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Command,
  Layers3,
  LineChart,
  MousePointer2,
  Play,
  Sparkles,
  WandSparkles,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const features = [
  { icon: WandSparkles, title: "Create at the speed of thought", text: "Turn a rough idea into campaign-ready copy, visuals, and variations in seconds." },
  { icon: Layers3, title: "Everything in one command center", text: "Plan, produce, schedule, and measure your marketing without stitching tools together." },
  { icon: LineChart, title: "Know what moves the needle", text: "See the story behind your numbers with clean, actionable performance intelligence." },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080808] text-white">
      <div className="pointer-events-none fixed inset-0 opacity-60 [background-image:linear-gradient(rgba(255,255,255,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.045)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" /><div className="pointer-events-none fixed left-1/2 top-[-18rem] h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-blue-500/15 blur-[120px]" />
      <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <Link href="/" className="flex items-center gap-3 text-xl font-semibold tracking-[-0.06em]"><span className="flex h-8 items-center overflow-hidden rounded-lg bg-white px-2.5 shadow-[0_0_24px_rgba(80,140,255,.22)]"><Image src="/webfx-logo.svg" alt="WebFX" width={120} height={36} className="h-6 w-auto" /></span><span className="text-white/25">×</span><span>SHADOW<span className="text-white/40">.</span></span></Link>
        <div className="hidden items-center gap-8 text-sm text-white/55 md:flex">
          <a href="#product" className="transition hover:text-white">Product</a>
          <a href="#workflow" className="transition hover:text-white">Workflow</a>
          <a href="#pricing" className="transition hover:text-white">Pricing</a>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/sign-in" className="hidden text-sm text-white/65 transition hover:text-white sm:block">Sign in</Link>
          <Link href="/dashboard" className="hidden text-sm text-white/65 transition hover:text-white sm:block">Dashboard</Link><Link href="/sign-up" className="rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-white/85">Get started <ArrowRight className="ml-1 inline h-3.5 w-3.5" /></Link>
        </div>
      </nav>

      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-24 pt-20 lg:px-10 lg:pb-36 lg:pt-28 [perspective:1400px]">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="max-w-4xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs text-white/65 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_12px_#60a5fa]" /> The operating system for modern marketing
          </div>
          <h1 className="max-w-4xl text-6xl font-medium leading-[0.93] tracking-[-0.075em] text-white sm:text-7xl lg:text-[7.7rem]">Make your best<br /><span className="text-white/42">marketing inevitable.</span></h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-white/55 sm:text-xl">Shadow turns strategy into momentum. Create sharper campaigns, move faster, and build a brand people remember.</p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="/sign-up" className="group rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition hover:scale-[1.02] hover:bg-white/90">Start building free <ArrowRight className="ml-2 inline h-4 w-4 transition group-hover:translate-x-1" /></Link>
            <Link href="/dashboard" className="group inline-flex items-center rounded-full border border-white/15 px-6 py-3.5 text-sm text-white/75 transition hover:border-white/35 hover:bg-white/[0.06]">Open dashboard <ArrowRight className="ml-2 h-4 w-4" /></Link><a href="#product" className="group inline-flex items-center rounded-full border border-white/15 px-6 py-3.5 text-sm text-white/75 transition hover:border-white/35 hover:bg-white/[0.06]"><Play className="mr-2 h-4 w-4 fill-current" /> See how it works</a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 40, rotateX: 10, scale: .94 }} animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }} transition={{ delay: .25, duration: 1.1, ease: [0.22, 1, 0.36, 1] }} whileHover={{ rotateX: 2, rotateY: -2, scale: 1.01 }} className="relative mt-24 transform-gpu lg:mt-32" style={{ transformStyle: "preserve-3d" }}>
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 28, repeat: Infinity, ease: "linear" }} className="absolute -inset-20 rounded-full border border-blue-300/20 bg-[radial-gradient(circle_at_30%_20%,rgba(91,140,255,.28),transparent_25%),radial-gradient(circle_at_70%_80%,rgba(155,140,255,.2),transparent_24%)] blur-[1px]" />
          <div className="absolute -inset-16 bg-white/[0.06] blur-3xl" />
          <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#111111] shadow-2xl shadow-black">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4"><div className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-white/20" /><i className="h-2.5 w-2.5 rounded-full bg-white/20" /><i className="h-2.5 w-2.5 rounded-full bg-white/20" /></div><span className="text-[11px] tracking-[.2em] text-white/30">SHADOW / OVERVIEW</span><Command className="h-4 w-4 text-white/30" /></div>
            <div className="grid min-h-[360px] lg:grid-cols-[220px_1fr]">
              <div className="hidden border-r border-white/10 p-5 lg:block"><div className="mb-10 flex items-center gap-2 text-sm font-semibold tracking-[-.04em]"><span className="flex h-5 items-center overflow-hidden rounded bg-white px-1.5"><Image src="/webfx-logo.svg" alt="WebFX" width={74} height={22} className="h-4 w-auto" /></span><span className="text-white/25">×</span><span>SHADOW<span className="text-white/35">.</span></span></div>{["Overview", "Campaigns", "Content Studio", "Analytics"].map((item, i) => <div key={item} className={`mb-2 rounded-lg px-3 py-2 text-xs ${i === 0 ? "bg-white text-black" : "text-white/40"}`}>{item}</div>)}</div>
              <div className="p-6 sm:p-8"><div className="flex items-end justify-between"><div><p className="text-xs uppercase tracking-[.18em] text-white/35">Good morning, Alex</p><h2 className="mt-2 text-2xl tracking-[-.05em] sm:text-3xl">Your momentum, at a glance.</h2></div><span className="hidden rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/45 sm:block">Last 30 days</span></div><div className="mt-8 grid gap-3 sm:grid-cols-3">{[["Reach", "24.5K", "+12.3%"], ["Engagement", "8.42%", "+4.8%"], ["Leads", "1,284", "+18.6%"]].map(([label, value, change]) => <div key={label} className="rounded-xl border border-white/10 bg-white/[0.035] p-4"><p className="text-xs text-white/35">{label}</p><p className="mt-4 text-2xl tracking-[-.05em]">{value}</p><p className="mt-1 text-xs text-white/50">{change} this month</p></div>)}</div><div className="mt-3 rounded-xl border border-white/10 bg-white/[0.035] p-5"><div className="flex justify-between text-xs text-white/40"><span>Campaign performance</span><span>Live</span></div><div className="mt-8 flex h-20 items-end gap-2">{[28,42,36,58,52,70,62,88,76,95,82,100].map((height, i) => <div key={i} className="flex-1 rounded-t bg-white/20 transition hover:bg-white" style={{ height: `${height}%` }} />)}</div></div></div>
            </div>
          </div>
        </motion.div>
      </section>

      <section id="product" className="relative z-10 border-t border-white/10 bg-white/[0.025] px-6 py-24 lg:px-10 lg:py-32"><div className="mx-auto max-w-7xl"><div className="max-w-2xl"><p className="text-xs uppercase tracking-[.24em] text-white/35">One calm place to grow</p><h2 className="mt-5 text-4xl tracking-[-.065em] sm:text-6xl">Less busywork.<br /><span className="text-white/40">More signal.</span></h2></div><div id="workflow" className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-3">{features.map(({ icon: Icon, title, text }, i) => <motion.div whileHover={{ y: -5 }} transition={{ duration: .25 }} key={title} className="bg-[#0d0d0d] p-7 sm:p-9"><div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06]"><Icon className="h-4 w-4" /></div><p className="mt-16 text-lg tracking-[-.03em]">0{i + 1}</p><h3 className="mt-3 text-xl tracking-[-.04em]">{title}</h3><p className="mt-3 text-sm leading-6 text-white/45">{text}</p></motion.div>)}</div></div></section>

      <section id="pricing" className="relative z-10 px-6 py-24 text-center lg:px-10 lg:py-36"><p className="text-xs uppercase tracking-[.24em] text-white/35">Start with clarity</p><h2 className="mx-auto mt-5 max-w-3xl text-4xl tracking-[-.06em] sm:text-6xl">Your next chapter deserves a better system.</h2><p className="mx-auto mt-6 max-w-lg text-white/45">Build your marketing practice on a foundation that feels as good as the work you want to put into the world.</p><Link href="/sign-up" className="mt-9 inline-flex items-center rounded-full bg-gradient-to-r from-blue-400 via-indigo-300 to-violet-400 px-6 py-3.5 text-sm font-semibold text-black shadow-[0_0_32px_rgba(91,140,255,.25)] transition hover:scale-[1.02]">Get started free <ChevronRight className="ml-1 h-4 w-4" /></Link></section>
      <footer className="relative z-10 flex flex-col justify-between gap-4 border-t border-white/10 px-6 py-8 text-xs text-white/35 sm:flex-row lg:px-10"><span className="flex items-center gap-2 font-semibold tracking-[-.04em] text-white/70"><span className="flex h-5 items-center overflow-hidden rounded bg-white px-1.5"><Image src="/webfx-logo.svg" alt="WebFX" width={74} height={22} className="h-4 w-auto" /></span><span>× SHADOW.</span></span><span>© 2025 Shadow. Built for momentum.</span></footer>
    </main>
  );
}
