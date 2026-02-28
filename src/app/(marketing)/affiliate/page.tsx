"use client";

import Link from "next/link";
import { ArrowRight, DollarSign, Link2, BarChart3, Users, Repeat, Zap } from "lucide-react";

const steps = [
  { icon: Link2, title: "Get Your Link", desc: "Sign up for free and get your unique referral link and tracking dashboard instantly." },
  { icon: Users, title: "Share & Refer", desc: "Share with your audience — blog posts, YouTube, Twitter, newsletters. We provide banners and copy." },
  { icon: DollarSign, title: "Earn 30% Recurring", desc: "Earn 30% of every payment your referrals make — for as long as they stay subscribed. No cap." },
];

const benefits = [
  { icon: Repeat, title: "Recurring Commission", desc: "30% of every payment, every month. Not a one-time payout — real recurring revenue." },
  { icon: BarChart3, title: "Real-Time Dashboard", desc: "Track clicks, conversions, and earnings in real-time. Full transparency, always." },
  { icon: Zap, title: "90-Day Cookie", desc: "90-day attribution window. If someone clicks your link and signs up within 3 months, you get paid." },
  { icon: DollarSign, title: "$50 Minimum Payout", desc: "Low $50 minimum payout via PayPal or Stripe. Get paid on the 1st of every month." },
  { icon: Users, title: "Dedicated Support", desc: "Questions? Your dedicated affiliate manager is one email away." },
  { icon: Link2, title: "Marketing Assets", desc: "Banners, email templates, landing page copy — everything you need to start promoting today." },
];

export default function AffiliatePage() {
  return (
    <div className="bg-black pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Hero */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-1.5 text-sm text-emerald-300 mb-8">
            <DollarSign className="h-3.5 w-3.5" />
            Affiliate Program
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Earn <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">30% recurring</span> commission
          </h1>
          <p className="text-lg text-zinc-400 mb-10 leading-relaxed">
            Recommend CloudLaunch to your audience and earn 30% of every payment they make — forever.
            No cap on earnings. Real passive income for creators, developers, and influencers.
          </p>
          <Link
            href="/auth/signup"
            className="group inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-8 py-3.5 text-base font-semibold text-white hover:bg-emerald-500 transition-all"
          >
            Join the Program
            <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* How It Works */}
        <div className="mb-24">
          <h2 className="text-2xl font-bold text-white text-center mb-12">How it works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((s, i) => (
              <div key={s.title} className="text-center">
                <div className="inline-flex items-center justify-center rounded-2xl bg-emerald-500/10 p-4 mb-5">
                  <s.icon className="h-7 w-7 text-emerald-400" />
                </div>
                <div className="text-xs text-zinc-600 uppercase tracking-widest mb-2">Step {i + 1}</div>
                <h3 className="text-lg font-semibold text-white mb-2">{s.title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Earnings Calculator Preview */}
        <div className="mb-24">
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 md:p-12 max-w-3xl mx-auto text-center">
            <h3 className="text-xl font-bold text-white mb-2">Earning potential</h3>
            <p className="text-sm text-zinc-500 mb-8">Just 50 Pro plan referrals = $435/month in passive income</p>
            <div className="grid grid-cols-3 gap-6">
              <div>
                <div className="text-3xl font-bold text-emerald-400">$87</div>
                <div className="text-xs text-zinc-500 mt-1">10 Starter referrals/mo</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-emerald-400">$435</div>
                <div className="text-xs text-zinc-500 mt-1">50 Pro referrals/mo</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-emerald-400">$2,370</div>
                <div className="text-xs text-zinc-500 mt-1">100 Team referrals/mo</div>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="mb-24">
          <h2 className="text-2xl font-bold text-white text-center mb-12">Why partners love it</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="rounded-2xl border border-white/5 bg-white/[0.02] p-8">
                <b.icon className="h-6 w-6 text-emerald-400 mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">{b.title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <div className="rounded-3xl border border-emerald-500/20 bg-gradient-to-b from-emerald-500/10 to-transparent p-12 md:p-20 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Start earning today</h2>
            <p className="text-zinc-400 max-w-lg mx-auto mb-8">
              It takes 2 minutes to sign up. No approval process — get your link and start sharing immediately.
            </p>
            <Link
              href="/auth/signup"
              className="group inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-10 py-4 text-base font-semibold text-white hover:bg-emerald-500 transition-all"
            >
              Join the Affiliate Program
              <ArrowRight className="h-5 w-5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
