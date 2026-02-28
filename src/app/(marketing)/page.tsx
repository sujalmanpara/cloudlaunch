"use client";

import { useState } from "react";
import Link from "next/link";
import { Hero } from "@/components/marketing/hero";
import { PricingCard, type PricingPlan } from "@/components/marketing/pricing-card";
import {
  Rocket, MessageSquare, Shield, RefreshCw, BarChart3, Users,
  ArrowRight, ChevronDown, Server, Upload, Radio,
  Star,
} from "lucide-react";

/* ─── Data ─── */

const features = [
  { icon: Rocket, title: "1-Click Deploy", desc: "Connect your VPS, pick an agent, and deploy. No SSH, no Docker files, no config headaches. It just works." },
  { icon: MessageSquare, title: "Multi-Channel", desc: "Telegram, Discord, WhatsApp, Slack — set up any channel with a guided wizard. Reach users wherever they are." },
  { icon: Shield, title: "Always-On", desc: "Auto-restart, health checks, and 99.9% uptime SLA. Your agents stay online so you can sleep peacefully." },
  { icon: RefreshCw, title: "Auto-Updates", desc: "One click to update OpenClaw across all your agents. Zero-downtime rolling updates included." },
  { icon: BarChart3, title: "Analytics", desc: "CPU, memory, message volume, response times — real-time metrics for every agent in a beautiful dashboard." },
  { icon: Users, title: "Team Management", desc: "Invite teammates, assign roles, share agents. Built for teams shipping AI products together." },
];

const steps = [
  { icon: Server, num: "01", title: "Connect Your VPS", desc: "Add your server from Hetzner, DigitalOcean, Vultr, or any provider. We handle the SSH setup." },
  { icon: Upload, num: "02", title: "Deploy Your Agent", desc: "Choose your OpenClaw config, set environment variables, and deploy with a single click." },
  { icon: Radio, num: "03", title: "Go Live", desc: "Your agent is online. Monitor, manage, and scale — all from your CloudLaunch dashboard." },
];

const plans: PricingPlan[] = [
  { name: "Free", description: "Try it out", monthlyPrice: 0, yearlyPrice: 0, cta: "Get Started", features: ["1 agent", "Community support", "Basic analytics", "1 channel per agent", "500 messages/day"] },
  { name: "Starter", description: "For indie hackers", monthlyPrice: 9, yearlyPrice: 7, cta: "Start Free Trial", features: ["3 agents", "Email support", "Full analytics", "Unlimited channels", "10K messages/day", "Custom domains"] },
  { name: "Pro", description: "For growing teams", monthlyPrice: 29, yearlyPrice: 23, cta: "Start Free Trial", popular: true, features: ["10 agents", "Priority support", "Advanced analytics", "Unlimited channels", "Unlimited messages", "Custom domains", "API access", "Auto-updates"] },
  { name: "Team", description: "For organizations", monthlyPrice: 79, yearlyPrice: 63, cta: "Contact Sales", features: ["Unlimited agents", "Dedicated support + SLA", "Advanced analytics", "Unlimited everything", "Team management", "SSO / SAML", "Audit logs", "Custom integrations"] },
];

const testimonials = [
  { name: "Alex Rivera", role: "CTO, NexusAI", quote: "We migrated 40 agents to CloudLaunch in a single afternoon. The 1-click deploy is no joke — it actually works. Our DevOps overhead dropped to near zero.", avatar: "AR" },
  { name: "Sarah Chen", role: "Founder, AutoReply", quote: "I'm a solo founder running 6 customer support agents across Telegram and Discord. CloudLaunch lets me manage everything without touching a terminal. Game changer.", avatar: "SC" },
  { name: "Marcus Webb", role: "Lead Engineer, Cortex Labs", quote: "The real-time analytics alone are worth it. We caught a memory leak in production within minutes. Plus the team management features are exactly what we needed.", avatar: "MW" },
];

const faqs = [
  { q: "What is CloudLaunch?", a: "CloudLaunch is a SaaS platform that lets you deploy, manage, and monitor OpenClaw AI agents on any cloud VPS provider. Think of it as Vercel, but for AI agents." },
  { q: "Do I need my own VPS?", a: "Yes. CloudLaunch connects to your existing VPS from providers like Hetzner, DigitalOcean, Vultr, or OVH. You keep full control of your infrastructure while we handle the deployment and management layer." },
  { q: "Which AI agent frameworks are supported?", a: "CloudLaunch is built for OpenClaw agents. We handle installation, configuration, channel setup, and updates — all through an intuitive dashboard." },
  { q: "Is my data secure?", a: "Absolutely. Your agents run on YOUR servers. We never store your agent data, messages, or API keys on our infrastructure. SSH keys are encrypted at rest with AES-256." },
  { q: "Can I deploy to multiple regions?", a: "Yes. Connect VPS instances from different regions and providers. Deploy agents wherever your users are for the lowest latency." },
  { q: "What happens if my agent crashes?", a: "CloudLaunch monitors your agents 24/7 with automatic health checks. If an agent goes down, we auto-restart it within seconds and notify you immediately." },
  { q: "Do you offer a free plan?", a: "Yes! The free plan includes 1 agent with basic analytics and community support. No credit card required. Upgrade anytime as you scale." },
  { q: "Can I cancel anytime?", a: "Yes, all plans are month-to-month with no lock-in contracts. Cancel anytime from your dashboard. Yearly plans are refundable pro-rata." },
];

/* ─── Page ─── */

export default function LandingPage() {
  const [yearly, setYearly] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero */}
      <Hero />

      {/* Social Proof Bar */}
      <section className="border-y border-white/5 bg-black py-10">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-center text-sm text-zinc-600 mb-8 uppercase tracking-widest">Deploy to any provider</p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {["Hetzner", "DigitalOcean", "Vultr", "OVH", "AWS", "Linode"].map((p) => (
              <span key={p} className="text-lg font-semibold text-zinc-700 hover:text-zinc-400 transition-colors cursor-default">
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 md:py-32 bg-black">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-violet-400 uppercase tracking-widest mb-4">Features</p>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Everything you need to ship AI agents</h2>
            <p className="text-zinc-500 max-w-2xl mx-auto">From deployment to monitoring, CloudLaunch handles the infrastructure so you can focus on building.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="group rounded-2xl border border-white/5 bg-white/[0.02] p-8 hover:border-violet-500/30 hover:bg-violet-500/5 transition-all">
                <div className="inline-flex items-center justify-center rounded-xl bg-violet-500/10 p-3 mb-5">
                  <f.icon className="h-6 w-6 text-violet-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 md:py-32 bg-zinc-950">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-violet-400 uppercase tracking-widest mb-4">How It Works</p>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Three steps to always-on agents</h2>
            <p className="text-zinc-500 max-w-2xl mx-auto">No DevOps degree required. If you can click a button, you can deploy an agent.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((s, i) => (
              <div key={s.title} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-full w-full h-px bg-gradient-to-r from-white/10 to-transparent -translate-x-8" />
                )}
                <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-8">
                  <span className="text-5xl font-bold text-white/5">{s.num}</span>
                  <div className="inline-flex items-center justify-center rounded-xl bg-violet-500/10 p-3 mb-4 mt-4">
                    <s.icon className="h-6 w-6 text-violet-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{s.title}</h3>
                  <p className="text-sm text-zinc-500 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 md:py-32 bg-black">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-violet-400 uppercase tracking-widest mb-4">Pricing</p>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Simple, transparent pricing</h2>
            <p className="text-zinc-500 max-w-2xl mx-auto mb-8">Start free. Scale when you&apos;re ready. No surprises.</p>
            <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 p-1">
              <button onClick={() => setYearly(false)} className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${!yearly ? "bg-violet-600 text-white" : "text-zinc-400 hover:text-white"}`}>Monthly</button>
              <button onClick={() => setYearly(true)} className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${yearly ? "bg-violet-600 text-white" : "text-zinc-400 hover:text-white"}`}>
                Yearly <span className="text-violet-300 text-xs">-20%</span>
              </button>
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((p) => (
              <PricingCard key={p.name} plan={p} yearly={yearly} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 md:py-32 bg-zinc-950">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-violet-400 uppercase tracking-widest mb-4">Testimonials</p>
            <h2 className="text-3xl md:text-5xl font-bold text-white">Loved by builders</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-2xl border border-white/5 bg-white/[0.02] p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-yellow-500 text-yellow-500" />)}
                </div>
                <p className="text-zinc-300 text-sm leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-violet-500/20 flex items-center justify-center text-sm font-bold text-violet-300">{t.avatar}</div>
                  <div>
                    <div className="text-sm font-semibold text-white">{t.name}</div>
                    <div className="text-xs text-zinc-500">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 md:py-32 bg-black">
        <div className="mx-auto max-w-3xl px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-violet-400 uppercase tracking-widest mb-4">FAQ</p>
            <h2 className="text-3xl md:text-5xl font-bold text-white">Frequently asked questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <div key={i} className="rounded-xl border border-white/5 bg-white/[0.02]">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                >
                  <span className="text-sm font-medium text-white">{f.q}</span>
                  <ChevronDown className={`h-4 w-4 text-zinc-500 shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5 text-sm text-zinc-400 leading-relaxed">{f.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 md:py-32 bg-black">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <div className="rounded-3xl border border-violet-500/20 bg-gradient-to-b from-violet-500/10 to-transparent p-12 md:p-20">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Ready to launch your agents?</h2>
            <p className="text-zinc-400 max-w-xl mx-auto mb-10">
              Join thousands of developers who deploy and manage AI agents with CloudLaunch. Start for free — no credit card required.
            </p>
            <Link
              href="/auth/signup"
              className="group inline-flex items-center gap-2 rounded-xl bg-violet-600 px-10 py-4 text-base font-semibold text-white hover:bg-violet-500 transition-all hover:shadow-lg hover:shadow-violet-600/25"
            >
              Get Started Free
              <ArrowRight className="h-5 w-5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
