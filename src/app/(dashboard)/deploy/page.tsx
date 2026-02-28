"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { Check, ChevronRight, Rocket, Server, Settings, Eye, Loader2, Terminal } from "lucide-react";

const providers = [
  { id: "hetzner", name: "Hetzner", desc: "EU-based, great value", logo: "🇩🇪" },
  { id: "digitalocean", name: "DigitalOcean", desc: "Simple, reliable", logo: "🌊" },
  { id: "vultr", name: "Vultr", desc: "Global locations", logo: "🌐" },
  { id: "ovh", name: "OVH", desc: "European hosting", logo: "🇫🇷" },
  { id: "custom", name: "Custom VPS", desc: "Any SSH-accessible server", logo: "🖥️" },
];

const regions = [
  { value: "eu-central-1", label: "EU Central (Frankfurt)" },
  { value: "eu-west-1", label: "EU West (Amsterdam)" },
  { value: "us-east-1", label: "US East (New York)" },
  { value: "us-west-2", label: "US West (San Francisco)" },
  { value: "ap-south-1", label: "Asia Pacific (Mumbai)" },
  { value: "ap-east-1", label: "Asia Pacific (Singapore)" },
];

const channels = [
  { id: "telegram", label: "Telegram", icon: "📱" },
  { id: "whatsapp", label: "WhatsApp", icon: "💬" },
  { id: "discord", label: "Discord", icon: "🎮" },
];

const deployLogs = [
  "→ Connecting to VPS via SSH...",
  "→ Connection established",
  "→ Installing Docker...",
  "→ Docker installed successfully",
  "→ Pulling OpenClaw v2.4.1...",
  "→ Configuring environment variables...",
  "→ Setting up Telegram channel...",
  "→ Starting agent container...",
  "→ Health check passed ✓",
  "→ Agent deployed successfully! 🚀",
];

export default function DeployPage() {
  const [step, setStep] = useState(1);
  const [provider, setProvider] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [sshHost, setSshHost] = useState("");
  const [sshUser, setSshUser] = useState("");
  const [sshKey, setSshKey] = useState("");
  const [agentName, setAgentName] = useState("");
  const [region, setRegion] = useState("");
  const [version, setVersion] = useState("v2.4.1");
  const [selectedChannels, setSelectedChannels] = useState<string[]>([]);
  const [deploying, setDeploying] = useState(false);
  const [logIndex, setLogIndex] = useState(0);

  const toggleChannel = (id: string) => {
    setSelectedChannels((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const startDeploy = () => {
    setDeploying(true);
    setLogIndex(0);
    const interval = setInterval(() => {
      setLogIndex((prev) => {
        if (prev >= deployLogs.length - 1) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 800);
  };

  const steps = [
    { num: 1, label: "Provider", icon: Server },
    { num: 2, label: "Configure", icon: Settings },
    { num: 3, label: "Deploy", icon: Rocket },
  ];

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Deploy New Agent</h1>
        <p className="text-sm text-zinc-400">Set up and deploy an AI agent to your VPS</p>
      </div>

      {/* Stepper */}
      <div className="flex items-center gap-2">
        {steps.map((s, i) => (
          <div key={s.num} className="flex items-center gap-2">
            <div
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 rounded-full text-sm",
                step === s.num
                  ? "bg-emerald-600/10 text-emerald-500 border border-emerald-500/20"
                  : step > s.num
                  ? "bg-emerald-600/10 text-emerald-500"
                  : "bg-zinc-800 text-zinc-500"
              )}
            >
              {step > s.num ? (
                <Check className="w-4 h-4" />
              ) : (
                <s.icon className="w-4 h-4" />
              )}
              <span className="hidden sm:inline">{s.label}</span>
            </div>
            {i < steps.length - 1 && <ChevronRight className="w-4 h-4 text-zinc-600" />}
          </div>
        ))}
      </div>

      {/* Step 1: Provider */}
      {step === 1 && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {providers.map((p) => (
              <Card
                key={p.id}
                className={cn(
                  "cursor-pointer transition-colors bg-zinc-900 border-zinc-800 hover:border-zinc-700",
                  provider === p.id && "border-emerald-500 bg-emerald-500/5"
                )}
                onClick={() => setProvider(p.id)}
              >
                <CardContent className="p-4 flex items-center gap-3">
                  <span className="text-2xl">{p.logo}</span>
                  <div>
                    <p className="font-medium text-white text-sm">{p.name}</p>
                    <p className="text-xs text-zinc-500">{p.desc}</p>
                  </div>
                  {provider === p.id && <Check className="w-4 h-4 text-emerald-500 ml-auto" />}
                </CardContent>
              </Card>
            ))}
          </div>

          {provider && provider !== "custom" && (
            <div className="space-y-3">
              <Label className="text-zinc-300">API Key</Label>
              <Input
                placeholder="Enter your API key"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500"
              />
            </div>
          )}

          {provider === "custom" && (
            <div className="space-y-3">
              <div className="space-y-2">
                <Label className="text-zinc-300">SSH Host</Label>
                <Input placeholder="192.168.1.100" value={sshHost} onChange={(e) => setSshHost(e.target.value)} className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500" />
              </div>
              <div className="space-y-2">
                <Label className="text-zinc-300">SSH User</Label>
                <Input placeholder="root" value={sshUser} onChange={(e) => setSshUser(e.target.value)} className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500" />
              </div>
              <div className="space-y-2">
                <Label className="text-zinc-300">SSH Private Key</Label>
                <Input placeholder="Paste your private key or path" value={sshKey} onChange={(e) => setSshKey(e.target.value)} className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500" />
              </div>
            </div>
          )}

          <Button
            onClick={() => setStep(2)}
            disabled={!provider}
            className="bg-emerald-600 hover:bg-emerald-500 text-white"
          >
            Continue <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      )}

      {/* Step 2: Configure */}
      {step === 2 && (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label className="text-zinc-300">Agent Name</Label>
            <Input
              placeholder="my-awesome-agent"
              value={agentName}
              onChange={(e) => setAgentName(e.target.value)}
              className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-zinc-300">Region</Label>
            <Select value={region} onValueChange={setRegion}>
              <SelectTrigger className="bg-zinc-900 border-zinc-800 text-zinc-300">
                <SelectValue placeholder="Select region" />
              </SelectTrigger>
              <SelectContent className="bg-zinc-900 border-zinc-800">
                {regions.map((r) => (
                  <SelectItem key={r.value} value={r.value}>{r.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-zinc-300">OpenClaw Version</Label>
            <Select value={version} onValueChange={setVersion}>
              <SelectTrigger className="bg-zinc-900 border-zinc-800 text-zinc-300">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-zinc-900 border-zinc-800">
                <SelectItem value="v2.4.1">v2.4.1 (Latest)</SelectItem>
                <SelectItem value="v2.3.0">v2.3.0</SelectItem>
                <SelectItem value="v2.2.5">v2.2.5</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-zinc-300">Channels</Label>
            <div className="flex gap-3">
              {channels.map((ch) => (
                <div
                  key={ch.id}
                  onClick={() => toggleChannel(ch.id)}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-md border cursor-pointer transition-colors text-sm",
                    selectedChannels.includes(ch.id)
                      ? "border-emerald-500 bg-emerald-500/5 text-emerald-400"
                      : "border-zinc-800 bg-zinc-900 text-zinc-400 hover:border-zinc-700"
                  )}
                >
                  <span>{ch.icon}</span>
                  <span>{ch.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setStep(1)} className="border-zinc-700 text-zinc-300 hover:bg-zinc-800">
              Back
            </Button>
            <Button
              onClick={() => setStep(3)}
              disabled={!agentName || !region}
              className="bg-emerald-600 hover:bg-emerald-500 text-white"
            >
              Review <Eye className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 3: Review + Deploy */}
      {step === 3 && (
        <div className="space-y-4">
          <Card className="bg-zinc-900 border-zinc-800">
            <CardContent className="p-4 space-y-3">
              <h3 className="text-sm font-medium text-white mb-2">Deployment Summary</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-zinc-500">Provider</span>
                  <p className="text-white">{providers.find((p) => p.id === provider)?.name}</p>
                </div>
                <div>
                  <span className="text-zinc-500">Agent Name</span>
                  <p className="text-white">{agentName}</p>
                </div>
                <div>
                  <span className="text-zinc-500">Region</span>
                  <p className="text-white">{regions.find((r) => r.value === region)?.label}</p>
                </div>
                <div>
                  <span className="text-zinc-500">Version</span>
                  <p className="text-white">{version}</p>
                </div>
                <div className="col-span-2">
                  <span className="text-zinc-500">Channels</span>
                  <div className="flex gap-2 mt-1">
                    {selectedChannels.map((ch) => (
                      <Badge key={ch} variant="outline" className="bg-zinc-800 border-zinc-700 text-zinc-300">
                        {channels.find((c) => c.id === ch)?.label}
                      </Badge>
                    ))}
                    {selectedChannels.length === 0 && <span className="text-zinc-500 text-sm">None selected</span>}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {deploying && (
            <Card className="bg-zinc-950 border-zinc-800">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Terminal className="w-4 h-4 text-emerald-500" />
                  <span className="text-sm font-medium text-white">Deployment Logs</span>
                </div>
                <div className="font-mono text-xs space-y-1 max-h-48 overflow-auto">
                  {deployLogs.slice(0, logIndex + 1).map((log, i) => (
                    <p key={i} className={cn(
                      log.includes("✓") || log.includes("🚀") ? "text-emerald-400" : "text-zinc-400"
                    )}>
                      {log}
                    </p>
                  ))}
                  {logIndex < deployLogs.length - 1 && (
                    <p className="text-zinc-500 animate-pulse">...</p>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          <div className="flex gap-3">
            {!deploying && (
              <Button variant="outline" onClick={() => setStep(2)} className="border-zinc-700 text-zinc-300 hover:bg-zinc-800">
                Back
              </Button>
            )}
            <Button
              onClick={startDeploy}
              disabled={deploying}
              className="bg-emerald-600 hover:bg-emerald-500 text-white"
            >
              {deploying ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  Deploying...
                </>
              ) : (
                <>
                  <Rocket className="w-4 h-4 mr-2" />
                  Deploy Agent
                </>
              )}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
