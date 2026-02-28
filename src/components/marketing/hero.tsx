"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Play, Zap, Globe, Shield } from "lucide-react";

function AnimatedCounter({ end, suffix = "", duration = 2000 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [end, duration]);
  return <>{count.toLocaleString()}{suffix}</>;
}

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-black pt-32 pb-20 md:pt-40 md:pb-32">
      {/* Gradient bg */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-900/20 via-black to-black" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-[800px] bg-violet-600/10 blur-[120px] rounded-full" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-1.5 text-sm text-violet-300 mb-8">
            <Zap className="h-3.5 w-3.5" />
            Now with 1-click multi-channel setup
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.1] mb-6">
            Deploy AI Agents
            <br />
            <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              to Any Cloud
            </span>
          </h1>

          <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Go from code to always-on AI agent in under 2 minutes. Connect your VPS, deploy with one click, and manage everything from a single dashboard.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link
              href="/auth/signup"
              className="group flex items-center gap-2 rounded-xl bg-violet-600 px-8 py-3.5 text-base font-semibold text-white hover:bg-violet-500 transition-all hover:shadow-lg hover:shadow-violet-600/25"
            >
              Start Deploying Free
              <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <Link
              href="#"
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-8 py-3.5 text-base font-medium text-zinc-300 hover:bg-white/10 transition-colors"
            >
              <Play className="h-4 w-4" />
              Watch Demo
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto mb-16">
            {[
              { value: 12000, suffix: "+", label: "Agents Deployed" },
              { value: 99.9, suffix: "%", label: "Uptime SLA" },
              { value: 4800, suffix: "+", label: "Happy Teams" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-2xl md:text-3xl font-bold text-white">
                  <AnimatedCounter end={s.value} suffix={s.suffix} />
                </div>
                <div className="text-sm text-zinc-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Dashboard mockup */}
          <div className="relative mx-auto max-w-5xl">
            <div className="absolute -inset-4 bg-gradient-to-b from-violet-600/20 to-transparent rounded-2xl blur-xl" />
            <div className="relative rounded-xl border border-white/10 bg-zinc-950 p-1 shadow-2xl">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
                <div className="h-3 w-3 rounded-full bg-red-500/60" />
                <div className="h-3 w-3 rounded-full bg-yellow-500/60" />
                <div className="h-3 w-3 rounded-full bg-green-500/60" />
                <span className="ml-3 text-xs text-zinc-600">dashboard.cloudlaunch.dev</span>
              </div>
              <div className="p-6 md:p-8">
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {[
                    { icon: Zap, label: "Active Agents", value: "12", color: "text-emerald-400" },
                    { icon: Globe, label: "Regions", value: "6", color: "text-blue-400" },
                    { icon: Shield, label: "Uptime", value: "99.97%", color: "text-violet-400" },
                  ].map((c) => (
                    <div key={c.label} className="rounded-lg border border-white/5 bg-white/[0.02] p-4">
                      <c.icon className={`h-5 w-5 ${c.color} mb-2`} />
                      <div className="text-2xl font-bold text-white">{c.value}</div>
                      <div className="text-xs text-zinc-500">{c.label}</div>
                    </div>
                  ))}
                </div>
                <div className="space-y-3">
                  {["jarvis-telegram", "support-bot", "sales-agent"].map((name, i) => (
                    <div key={name} className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className={`h-2 w-2 rounded-full ${i < 2 ? "bg-emerald-400" : "bg-yellow-400"}`} />
                        <span className="text-sm text-zinc-300 font-mono">{name}</span>
                      </div>
                      <span className="text-xs text-zinc-600">Hetzner · Falkenstein</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
