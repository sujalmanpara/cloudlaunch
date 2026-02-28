"use client";

import { useState } from "react";
import { WizardSteps } from "@/components/channels/wizard-steps";
import { ConnectionStatus } from "@/components/channels/connection-status";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  MessageCircle,
  ExternalLink,
  Eye,
  EyeOff,
  Loader2,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Send,
  PartyPopper,
  Copy,
} from "lucide-react";
import Link from "next/link";

const steps = [
  { title: "Create Bot", description: "Via BotFather" },
  { title: "Bot Token", description: "Enter credentials" },
  { title: "Webhook", description: "Auto-configure" },
  { title: "Test", description: "Send message" },
  { title: "Done", description: "Go live" },
];

export default function TelegramSetupPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [token, setToken] = useState("");
  const [showToken, setShowToken] = useState(false);
  const [validating, setValidating] = useState(false);
  const [botInfo, setBotInfo] = useState<{ username: string; name: string } | null>(null);
  const [webhookSet, setWebhookSet] = useState(false);
  const [settingWebhook, setSettingWebhook] = useState(false);
  const [testSent, setTestSent] = useState(false);
  const [error, setError] = useState("");

  const validateToken = async () => {
    setValidating(true);
    setError("");
    try {
      const res = await fetch("/api/channels/telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "validate", token }),
      });
      const data = await res.json();
      if (data.ok) {
        setBotInfo(data.bot);
        setCurrentStep(2);
      } else {
        setError(data.error || "Invalid token");
      }
    } catch {
      setError("Failed to validate token");
    } finally {
      setValidating(false);
    }
  };

  const setupWebhook = async () => {
    setSettingWebhook(true);
    try {
      const res = await fetch("/api/channels/telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "webhook", token }),
      });
      const data = await res.json();
      if (data.ok) {
        setWebhookSet(true);
        setCurrentStep(3);
      } else {
        setError(data.error || "Failed to set webhook");
      }
    } catch {
      setError("Failed to set webhook");
    } finally {
      setSettingWebhook(false);
    }
  };

  const sendTest = async () => {
    setTestSent(false);
    try {
      const res = await fetch("/api/channels/telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "test", token }),
      });
      const data = await res.json();
      if (data.ok) {
        setTestSent(true);
        setTimeout(() => setCurrentStep(4), 1500);
      }
    } catch {
      setError("Failed to send test message");
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <Link href="/channels" className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Channels
      </Link>

      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-sky-500/10 flex items-center justify-center">
          <MessageCircle className="w-5 h-5 text-sky-400" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">Connect Telegram</h1>
          <p className="text-sm text-zinc-400">Set up your Telegram bot in 5 easy steps</p>
        </div>
      </div>

      <WizardSteps steps={steps} currentStep={currentStep} onStepClick={setCurrentStep} />

      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        {/* Step 1: Create Bot */}
        {currentStep === 0 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white">Create a Telegram Bot</h2>
            <div className="rounded-lg bg-zinc-800/50 p-4 space-y-3">
              <p className="text-sm text-zinc-300">Follow these steps in Telegram:</p>
              <ol className="text-sm text-zinc-400 space-y-2 list-decimal list-inside">
                <li>Open Telegram and search for <span className="text-sky-400 font-medium">@BotFather</span></li>
                <li>Send <code className="bg-zinc-800 px-1.5 py-0.5 rounded text-violet-300">/newbot</code></li>
                <li>Choose a name for your bot</li>
                <li>Choose a username (must end in &quot;bot&quot;)</li>
                <li>Copy the API token BotFather gives you</li>
              </ol>
            </div>
            <div className="rounded-lg bg-zinc-800/30 border border-zinc-700/50 p-8 flex items-center justify-center">
              <div className="text-center text-zinc-500">
                <MessageCircle className="w-12 h-12 mx-auto mb-2 opacity-30" />
                <p className="text-xs">BotFather walkthrough animation</p>
              </div>
            </div>
            <div className="flex gap-3">
              <a href="https://t.me/BotFather" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="border-zinc-700 text-zinc-300">
                  <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                  Open BotFather
                </Button>
              </a>
              <Button onClick={() => setCurrentStep(1)} className="bg-violet-600 hover:bg-violet-700 text-white ml-auto">
                I have my token <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Enter Token */}
        {currentStep === 1 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white">Enter Bot Token</h2>
            <p className="text-sm text-zinc-400">Paste the API token you received from BotFather</p>
            <div className="relative">
              <Input
                type={showToken ? "text" : "password"}
                value={token}
                onChange={(e) => { setToken(e.target.value); setError(""); }}
                placeholder="123456789:ABCdefGHIjklMNOpqrSTUvwxYZ"
                className="bg-zinc-800 border-zinc-700 text-white pr-10 font-mono text-sm"
              />
              <button
                onClick={() => setShowToken(!showToken)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300"
              >
                {showToken ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {error && <p className="text-sm text-red-400">{error}</p>}
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setCurrentStep(0)} className="border-zinc-700 text-zinc-300">
                <ArrowLeft className="w-4 h-4 mr-1.5" /> Back
              </Button>
              <Button
                onClick={validateToken}
                disabled={!token.trim() || validating}
                className="bg-violet-600 hover:bg-violet-700 text-white ml-auto"
              >
                {validating ? <Loader2 className="w-4 h-4 mr-1.5 animate-spin" /> : <CheckCircle2 className="w-4 h-4 mr-1.5" />}
                {validating ? "Validating..." : "Validate & Continue"}
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Webhook */}
        {currentStep === 2 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white">Configure Webhook</h2>
            {botInfo && (
              <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-3 flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <p className="text-sm text-emerald-300 font-medium">{botInfo.name}</p>
                  <p className="text-xs text-emerald-400/70">@{botInfo.username}</p>
                </div>
              </div>
            )}
            <p className="text-sm text-zinc-400">
              We&apos;ll automatically configure the webhook URL so your agent receives messages in real time.
            </p>
            <div className="rounded-lg bg-zinc-800/50 p-3 font-mono text-xs text-zinc-400 flex items-center justify-between">
              <span>https://your-agent.cloudlaunch.io/api/webhook/telegram</span>
              <button className="text-zinc-500 hover:text-zinc-300"><Copy className="w-3.5 h-3.5" /></button>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setCurrentStep(1)} className="border-zinc-700 text-zinc-300">
                <ArrowLeft className="w-4 h-4 mr-1.5" /> Back
              </Button>
              <Button onClick={setupWebhook} disabled={settingWebhook} className="bg-violet-600 hover:bg-violet-700 text-white ml-auto">
                {settingWebhook ? <Loader2 className="w-4 h-4 mr-1.5 animate-spin" /> : null}
                {settingWebhook ? "Setting up..." : "Set Webhook & Continue"}
                {!settingWebhook && <ArrowRight className="w-4 h-4 ml-1.5" />}
              </Button>
            </div>
          </div>
        )}

        {/* Step 4: Test */}
        {currentStep === 3 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white">Test Your Bot</h2>
            <p className="text-sm text-zinc-400">Send a test message to verify everything is working correctly.</p>
            <div className="rounded-lg bg-zinc-800/30 border border-zinc-700/50 p-6 text-center">
              {testSent ? (
                <div className="space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                  <p className="text-emerald-300 font-medium">Test message sent!</p>
                  <p className="text-xs text-zinc-500">Check your Telegram bot</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <Send className="w-10 h-10 text-zinc-600 mx-auto" />
                  <p className="text-zinc-400 text-sm">Click below to send a test message</p>
                </div>
              )}
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setCurrentStep(2)} className="border-zinc-700 text-zinc-300">
                <ArrowLeft className="w-4 h-4 mr-1.5" /> Back
              </Button>
              <Button onClick={sendTest} disabled={testSent} className="bg-violet-600 hover:bg-violet-700 text-white ml-auto">
                <Send className="w-4 h-4 mr-1.5" /> Send Test Message
              </Button>
            </div>
          </div>
        )}

        {/* Step 5: Done */}
        {currentStep === 4 && (
          <div className="text-center py-6 space-y-4">
            <PartyPopper className="w-14 h-14 text-violet-400 mx-auto" />
            <h2 className="text-xl font-bold text-white">Telegram Connected!</h2>
            <p className="text-zinc-400 text-sm max-w-md mx-auto">
              Your agent is now live on Telegram. Messages will be forwarded to your OpenClaw agent in real time.
            </p>
            {botInfo && (
              <div className="inline-flex items-center gap-2">
                <ConnectionStatus status="connected" label={`@${botInfo.username}`} />
              </div>
            )}
            <div className="pt-2">
              <Link href="/channels">
                <Button className="bg-violet-600 hover:bg-violet-700 text-white">
                  Back to Channels
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
