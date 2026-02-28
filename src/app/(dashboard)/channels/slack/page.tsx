"use client";

import { useState } from "react";
import { WizardSteps } from "@/components/channels/wizard-steps";
import { ConnectionStatus } from "@/components/channels/connection-status";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  MessagesSquare,
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  PartyPopper,
  Loader2,
} from "lucide-react";
import Link from "next/link";

const steps = [
  { title: "Create App", description: "Slack Developer Portal" },
  { title: "OAuth", description: "Authorize access" },
  { title: "Done", description: "Connected" },
];

export default function SlackSetupPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [clientId, setClientId] = useState("");
  const [clientSecret, setClientSecret] = useState("");
  const [loading, setLoading] = useState(false);
  const [workspace, setWorkspace] = useState("");
  const [error, setError] = useState("");

  const startOAuth = () => {
    if (!clientId.trim() || !clientSecret.trim()) {
      setError("Both Client ID and Client Secret are required");
      return;
    }
    // In production, redirect to Slack OAuth
    const redirectUri = encodeURIComponent(`${window.location.origin}/api/channels/slack/callback`);
    const scopes = "chat:write,channels:read,channels:history,users:read";
    const oauthUrl = `https://slack.com/oauth/v2/authorize?client_id=${clientId}&scope=${scopes}&redirect_uri=${redirectUri}`;
    window.open(oauthUrl, "_blank");

    // Simulate successful OAuth
    setLoading(true);
    setTimeout(() => {
      setWorkspace("My Workspace");
      setCurrentStep(2);
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <Link href="/channels" className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Channels
      </Link>

      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
          <MessagesSquare className="w-5 h-5 text-amber-400" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">Connect Slack</h1>
          <p className="text-sm text-zinc-400">Add your agent to a Slack workspace via OAuth</p>
        </div>
      </div>

      <WizardSteps steps={steps} currentStep={currentStep} onStepClick={setCurrentStep} />

      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        {currentStep === 0 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white">Create a Slack App</h2>
            <div className="rounded-lg bg-zinc-800/50 p-4">
              <ol className="text-sm text-zinc-400 space-y-1.5 list-decimal list-inside">
                <li>Go to <a href="https://api.slack.com/apps" target="_blank" className="text-amber-400 hover:underline">api.slack.com/apps</a></li>
                <li>Click &quot;Create New App&quot; → &quot;From scratch&quot;</li>
                <li>Name your app and select a workspace</li>
                <li>Under OAuth &amp; Permissions, add bot scopes: <code className="bg-zinc-800 px-1 py-0.5 rounded text-xs text-violet-300">chat:write</code>, <code className="bg-zinc-800 px-1 py-0.5 rounded text-xs text-violet-300">channels:read</code></li>
                <li>Copy Client ID and Client Secret from Basic Information</li>
              </ol>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-sm text-zinc-400 mb-1 block">Client ID</label>
                <Input value={clientId} onChange={(e) => { setClientId(e.target.value); setError(""); }} placeholder="1234567890.1234567890" className="bg-zinc-800 border-zinc-700 text-white font-mono text-sm" />
              </div>
              <div>
                <label className="text-sm text-zinc-400 mb-1 block">Client Secret</label>
                <Input type="password" value={clientSecret} onChange={(e) => setClientSecret(e.target.value)} placeholder="Your client secret" className="bg-zinc-800 border-zinc-700 text-white font-mono text-sm" />
              </div>
            </div>
            {error && <p className="text-sm text-red-400">{error}</p>}
            <Button onClick={() => setCurrentStep(1)} disabled={!clientId.trim() || !clientSecret.trim()} className="bg-amber-600 hover:bg-amber-700 text-white w-full">
              Continue to OAuth <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
          </div>
        )}

        {currentStep === 1 && (
          <div className="text-center py-8 space-y-4">
            <MessagesSquare className="w-12 h-12 text-amber-400 mx-auto" />
            <h2 className="text-lg font-semibold text-white">Authorize Slack Access</h2>
            <p className="text-sm text-zinc-400 max-w-sm mx-auto">
              Click below to authorize your agent to access your Slack workspace.
            </p>
            <Button onClick={startOAuth} disabled={loading} className="bg-amber-600 hover:bg-amber-700 text-white">
              {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <ExternalLink className="w-4 h-4 mr-2" />}
              {loading ? "Connecting..." : "Install to Slack"}
            </Button>
          </div>
        )}

        {currentStep === 2 && (
          <div className="text-center py-6 space-y-4">
            <PartyPopper className="w-14 h-14 text-amber-400 mx-auto" />
            <h2 className="text-xl font-bold text-white">Slack Connected!</h2>
            <p className="text-zinc-400 text-sm">Your agent is now active in your Slack workspace.</p>
            <ConnectionStatus status="connected" label={workspace} />
            <div className="pt-2">
              <Link href="/channels">
                <Button className="bg-violet-600 hover:bg-violet-700 text-white">Back to Channels</Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
