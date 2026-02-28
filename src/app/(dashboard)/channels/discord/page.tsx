"use client";

import { useState } from "react";
import { WizardSteps } from "@/components/channels/wizard-steps";
import { ConnectionStatus } from "@/components/channels/connection-status";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Hash,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Loader2,
  CheckCircle2,
  Send,
  PartyPopper,
  Shield,
  Server,
} from "lucide-react";
import Link from "next/link";

const steps = [
  { title: "Bot Setup", description: "Create application" },
  { title: "Invite Bot", description: "Add to server" },
  { title: "Permissions", description: "Configure access" },
  { title: "Test", description: "Verify connection" },
];

interface Guild {
  id: string;
  name: string;
  icon: string | null;
  memberCount?: number;
}

export default function DiscordSetupPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [clientId, setClientId] = useState("");
  const [botToken, setBotToken] = useState("");
  const [guilds, setGuilds] = useState<Guild[]>([]);
  const [selectedGuild, setSelectedGuild] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [testPassed, setTestPassed] = useState(false);
  const [error, setError] = useState("");

  const permissions = [
    { name: "Send Messages", key: "send_messages", required: true },
    { name: "Read Message History", key: "read_history", required: true },
    { name: "Manage Webhooks", key: "manage_webhooks", required: false },
    { name: "Embed Links", key: "embed_links", required: false },
    { name: "Attach Files", key: "attach_files", required: false },
    { name: "Add Reactions", key: "add_reactions", required: false },
  ];

  const [enabledPerms, setEnabledPerms] = useState<Record<string, boolean>>(
    Object.fromEntries(permissions.map((p) => [p.key, p.required]))
  );

  const startOAuth = () => {
    if (!clientId.trim()) { setError("Client ID is required"); return; }
    // In production, redirect to Discord OAuth
    const oauthUrl = `https://discord.com/api/oauth2/authorize?client_id=${clientId}&permissions=274877975552&scope=bot%20applications.commands`;
    window.open(oauthUrl, "_blank");
    // Simulate fetching guilds after invite
    setGuilds([
      { id: "1", name: "My Community", icon: null, memberCount: 1250 },
      { id: "2", name: "Dev Server", icon: null, memberCount: 45 },
    ]);
    setCurrentStep(1);
  };

  const selectGuildAndContinue = () => {
    if (!selectedGuild) return;
    setCurrentStep(2);
  };

  const savePermissions = () => {
    setCurrentStep(3);
  };

  const sendTestMessage = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/channels/discord", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "test", guildId: selectedGuild, token: botToken }),
      });
      const data = await res.json();
      if (data.ok) setTestPassed(true);
    } catch {
      setError("Test failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <Link href="/channels" className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Channels
      </Link>

      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center">
          <Hash className="w-5 h-5 text-indigo-400" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">Connect Discord</h1>
          <p className="text-sm text-zinc-400">Add your agent bot to a Discord server</p>
        </div>
      </div>

      <WizardSteps steps={steps} currentStep={currentStep} onStepClick={setCurrentStep} />

      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        {/* Step 1: Bot Setup */}
        {currentStep === 0 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white">Create a Discord Application</h2>
            <div className="rounded-lg bg-zinc-800/50 p-4 space-y-2">
              <ol className="text-sm text-zinc-400 space-y-1.5 list-decimal list-inside">
                <li>Go to the <a href="https://discord.com/developers/applications" target="_blank" className="text-indigo-400 hover:underline">Discord Developer Portal</a></li>
                <li>Click &quot;New Application&quot; and give it a name</li>
                <li>Go to the &quot;Bot&quot; section and create a bot</li>
                <li>Copy the Client ID and Bot Token below</li>
              </ol>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-sm text-zinc-400 mb-1 block">Application Client ID</label>
                <Input value={clientId} onChange={(e) => { setClientId(e.target.value); setError(""); }} placeholder="123456789012345678" className="bg-zinc-800 border-zinc-700 text-white font-mono text-sm" />
              </div>
              <div>
                <label className="text-sm text-zinc-400 mb-1 block">Bot Token</label>
                <Input type="password" value={botToken} onChange={(e) => setBotToken(e.target.value)} placeholder="Your bot token" className="bg-zinc-800 border-zinc-700 text-white font-mono text-sm" />
              </div>
            </div>
            {error && <p className="text-sm text-red-400">{error}</p>}
            <Button onClick={startOAuth} className="bg-indigo-600 hover:bg-indigo-700 text-white w-full">
              <ExternalLink className="w-4 h-4 mr-2" /> Invite Bot to Server
            </Button>
          </div>
        )}

        {/* Step 2: Server Selection */}
        {currentStep === 1 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white">Select Server</h2>
            <p className="text-sm text-zinc-400">Choose which server your agent should operate in.</p>
            <div className="space-y-2">
              {guilds.map((guild) => (
                <button
                  key={guild.id}
                  onClick={() => setSelectedGuild(guild.id)}
                  className={`w-full rounded-lg border p-3 flex items-center gap-3 transition-all text-left ${
                    selectedGuild === guild.id
                      ? "border-indigo-500 bg-indigo-500/10"
                      : "border-zinc-700 bg-zinc-800/50 hover:border-zinc-600"
                  }`}
                >
                  <div className="w-9 h-9 rounded-full bg-zinc-700 flex items-center justify-center">
                    <Server className="w-4 h-4 text-zinc-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{guild.name}</p>
                    {guild.memberCount && <p className="text-xs text-zinc-500">{guild.memberCount} members</p>}
                  </div>
                  {selectedGuild === guild.id && <CheckCircle2 className="w-5 h-5 text-indigo-400 ml-auto" />}
                </button>
              ))}
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setCurrentStep(0)} className="border-zinc-700 text-zinc-300">
                <ArrowLeft className="w-4 h-4 mr-1.5" /> Back
              </Button>
              <Button onClick={selectGuildAndContinue} disabled={!selectedGuild} className="bg-indigo-600 hover:bg-indigo-700 text-white ml-auto">
                Continue <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Permissions */}
        {currentStep === 2 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <Shield className="w-5 h-5 text-indigo-400" /> Channel Permissions
            </h2>
            <p className="text-sm text-zinc-400">Configure what your bot can do in the server.</p>
            <div className="space-y-2">
              {permissions.map((perm) => (
                <label key={perm.key} className="flex items-center gap-3 rounded-lg bg-zinc-800/50 p-3 cursor-pointer hover:bg-zinc-800">
                  <input
                    type="checkbox"
                    checked={enabledPerms[perm.key]}
                    disabled={perm.required}
                    onChange={(e) => setEnabledPerms({ ...enabledPerms, [perm.key]: e.target.checked })}
                    className="rounded border-zinc-600 bg-zinc-700 text-indigo-500 focus:ring-indigo-500"
                  />
                  <span className="text-sm text-zinc-300">{perm.name}</span>
                  {perm.required && <span className="text-xs text-zinc-500 ml-auto">Required</span>}
                </label>
              ))}
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setCurrentStep(1)} className="border-zinc-700 text-zinc-300">
                <ArrowLeft className="w-4 h-4 mr-1.5" /> Back
              </Button>
              <Button onClick={savePermissions} className="bg-indigo-600 hover:bg-indigo-700 text-white ml-auto">
                Save & Test <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 4: Test */}
        {currentStep === 3 && (
          <div className="text-center py-6 space-y-4">
            {testPassed ? (
              <>
                <PartyPopper className="w-14 h-14 text-indigo-400 mx-auto" />
                <h2 className="text-xl font-bold text-white">Discord Connected!</h2>
                <p className="text-zinc-400 text-sm">Your agent is live on Discord.</p>
                <ConnectionStatus status="connected" label={guilds.find((g) => g.id === selectedGuild)?.name} />
                <Link href="/channels">
                  <Button className="bg-violet-600 hover:bg-violet-700 text-white mt-2">Back to Channels</Button>
                </Link>
              </>
            ) : (
              <>
                <Send className="w-10 h-10 text-zinc-600 mx-auto" />
                <h2 className="text-lg font-semibold text-white">Test Connection</h2>
                <p className="text-sm text-zinc-400">Send a test message to verify the bot is working.</p>
                {error && <p className="text-sm text-red-400">{error}</p>}
                <Button onClick={sendTestMessage} disabled={loading} className="bg-indigo-600 hover:bg-indigo-700 text-white">
                  {loading ? <Loader2 className="w-4 h-4 mr-1.5 animate-spin" /> : <Send className="w-4 h-4 mr-1.5" />}
                  Send Test Message
                </Button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
