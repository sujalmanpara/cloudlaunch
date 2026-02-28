"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Loader2, Terminal, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProviderSelector } from "@/components/servers/provider-selector";
import Link from "next/link";
import { cn } from "@/lib/utils";

const steps = [
  { id: 1, label: "Provider" },
  { id: 2, label: "Configure" },
  { id: 3, label: "Verify" },
  { id: 4, label: "Install" },
  { id: 5, label: "Ready" },
];

const hetznerPlans = [
  { id: "cx11", name: "CX11", vcpu: 1, ram: 2, disk: 20, price: "€3.29/mo" },
  { id: "cx21", name: "CX21", vcpu: 2, ram: 4, disk: 40, price: "€5.83/mo" },
  { id: "cx31", name: "CX31", vcpu: 2, ram: 8, disk: 80, price: "€10.49/mo" },
  { id: "cx41", name: "CX41", vcpu: 4, ram: 16, disk: 160, price: "€18.59/mo" },
];

const regions = [
  { id: "fsn1", name: "Falkenstein", flag: "🇩🇪" },
  { id: "nbg1", name: "Nuremberg", flag: "🇩🇪" },
  { id: "hel1", name: "Helsinki", flag: "🇫🇮" },
  { id: "ash", name: "Ashburn", flag: "🇺🇸" },
];

export default function AddServerPage() {
  const [step, setStep] = useState(1);
  const [provider, setProvider] = useState<string | null>(null);
  const [apiKey, setApiKey] = useState("");
  const [selectedPlan, setSelectedPlan] = useState("cx21");
  const [selectedRegion, setSelectedRegion] = useState("fsn1");
  const [customIp, setCustomIp] = useState("");
  const [customUser, setCustomUser] = useState("root");
  const [customAuth, setCustomAuth] = useState<"key" | "password">("key");
  const [customPassword, setCustomPassword] = useState("");
  const [customSshKey, setCustomSshKey] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);
  const [installing, setInstalling] = useState(false);
  const [installLog, setInstallLog] = useState<string[]>([]);
  const [installDone, setInstallDone] = useState(false);

  const canNext = () => {
    if (step === 1) return !!provider;
    if (step === 2) {
      if (provider === "custom") return customIp.length > 0;
      return apiKey.length > 0;
    }
    if (step === 3) return verified;
    if (step === 4) return installDone;
    return true;
  };

  const handleVerify = () => {
    setVerifying(true);
    // Simulate SSH verification
    setTimeout(() => {
      setVerifying(false);
      setVerified(true);
    }, 3000);
  };

  const handleInstall = () => {
    setInstalling(true);
    const logs = [
      "→ Updating system packages...",
      "  apt-get update && apt-get upgrade -y",
      "  ✓ System updated",
      "",
      "→ Installing Docker...",
      "  curl -fsSL https://get.docker.com | sh",
      "  ✓ Docker 24.0.7 installed",
      "",
      "→ Installing Node.js 20 LTS...",
      "  curl -fsSL https://deb.nodesource.com/setup_20.x | bash -",
      "  apt-get install -y nodejs",
      "  ✓ Node.js v20.11.0 installed",
      "",
      "→ Installing OpenClaw...",
      "  npm install -g openclaw",
      "  ✓ OpenClaw v2.1.0 installed",
      "",
      "→ Configuring firewall...",
      "  ufw allow 22/tcp",
      "  ufw allow 80/tcp",
      "  ufw allow 443/tcp",
      "  ✓ Firewall configured",
      "",
      "✅ Server ready for agent deployment!",
    ];

    logs.forEach((log, i) => {
      setTimeout(() => {
        setInstallLog((prev) => [...prev, log]);
        if (i === logs.length - 1) {
          setInstalling(false);
          setInstallDone(true);
        }
      }, (i + 1) * 300);
    });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Back */}
      <Link href="/servers" className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors">
        <ArrowLeft className="h-4 w-4" />
        Back to Servers
      </Link>

      <div>
        <h1 className="text-2xl font-bold text-white">Add Server</h1>
        <p className="text-sm text-zinc-400">Connect a new VPS to your CloudLaunch infrastructure</p>
      </div>

      {/* Step indicator */}
      <div className="flex items-center gap-2">
        {steps.map((s, i) => (
          <div key={s.id} className="flex items-center gap-2">
            <div className={cn(
              "flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold transition-colors",
              step > s.id ? "bg-violet-600 text-white" :
              step === s.id ? "bg-violet-500/20 text-violet-400 ring-1 ring-violet-500" :
              "bg-zinc-800 text-zinc-500"
            )}>
              {step > s.id ? <Check className="h-4 w-4" /> : s.id}
            </div>
            <span className={cn("text-xs hidden sm:inline", step >= s.id ? "text-zinc-300" : "text-zinc-600")}>{s.label}</span>
            {i < steps.length - 1 && <div className={cn("h-px w-8", step > s.id ? "bg-violet-600" : "bg-zinc-800")} />}
          </div>
        ))}
      </div>

      {/* Step content */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        {/* Step 1: Provider */}
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white">Choose a Provider</h2>
            <p className="text-sm text-zinc-400">Select your VPS provider or bring your own server.</p>
            <ProviderSelector selected={provider} onSelect={setProvider} />
          </div>
        )}

        {/* Step 2: Configure */}
        {step === 2 && provider !== "custom" && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-white">Configure {provider?.charAt(0).toUpperCase()}{provider?.slice(1)}</h2>

            <div className="space-y-2">
              <label className="text-sm text-zinc-400">API Key</label>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Enter your API key..."
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-violet-500 focus:outline-none"
              />
              <p className="text-xs text-zinc-500">Your API key is encrypted and stored securely.</p>
            </div>

            {provider === "hetzner" && (
              <>
                <div className="space-y-2">
                  <label className="text-sm text-zinc-400">Server Plan</label>
                  <div className="grid grid-cols-2 gap-3">
                    {hetznerPlans.map((plan) => (
                      <button
                        key={plan.id}
                        onClick={() => setSelectedPlan(plan.id)}
                        className={cn(
                          "rounded-lg border p-3 text-left transition-all",
                          selectedPlan === plan.id
                            ? "border-violet-500 bg-violet-500/10"
                            : "border-zinc-700 bg-zinc-800 hover:border-zinc-600"
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-white">{plan.name}</span>
                          <span className="text-xs text-violet-400">{plan.price}</span>
                        </div>
                        <p className="mt-1 text-xs text-zinc-500">{plan.vcpu} vCPU • {plan.ram} GB RAM • {plan.disk} GB SSD</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-zinc-400">Region</label>
                  <div className="flex flex-wrap gap-2">
                    {regions.map((r) => (
                      <button
                        key={r.id}
                        onClick={() => setSelectedRegion(r.id)}
                        className={cn(
                          "rounded-lg border px-3 py-2 text-sm transition-all",
                          selectedRegion === r.id
                            ? "border-violet-500 bg-violet-500/10 text-white"
                            : "border-zinc-700 bg-zinc-800 text-zinc-400 hover:border-zinc-600"
                        )}
                      >
                        {r.flag} {r.name}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {step === 2 && provider === "custom" && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-white">Custom Server Details</h2>

            <div className="space-y-2">
              <label className="text-sm text-zinc-400">IP Address</label>
              <input
                type="text"
                value={customIp}
                onChange={(e) => setCustomIp(e.target.value)}
                placeholder="123.45.67.89"
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2.5 text-sm text-white font-mono placeholder:text-zinc-500 focus:border-violet-500 focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm text-zinc-400">Username</label>
              <input
                type="text"
                value={customUser}
                onChange={(e) => setCustomUser(e.target.value)}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-violet-500 focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm text-zinc-400">Authentication</label>
              <div className="flex gap-3">
                <button
                  onClick={() => setCustomAuth("key")}
                  className={cn(
                    "rounded-lg border px-4 py-2 text-sm transition-all",
                    customAuth === "key" ? "border-violet-500 bg-violet-500/10 text-white" : "border-zinc-700 text-zinc-400"
                  )}
                >
                  SSH Key
                </button>
                <button
                  onClick={() => setCustomAuth("password")}
                  className={cn(
                    "rounded-lg border px-4 py-2 text-sm transition-all",
                    customAuth === "password" ? "border-violet-500 bg-violet-500/10 text-white" : "border-zinc-700 text-zinc-400"
                  )}
                >
                  Password
                </button>
              </div>
            </div>

            {customAuth === "password" ? (
              <div className="space-y-2">
                <label className="text-sm text-zinc-400">Password</label>
                <input
                  type="password"
                  value={customPassword}
                  onChange={(e) => setCustomPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-violet-500 focus:outline-none"
                />
              </div>
            ) : (
              <div className="space-y-2">
                <label className="text-sm text-zinc-400">SSH Private Key</label>
                <textarea
                  value={customSshKey}
                  onChange={(e) => setCustomSshKey(e.target.value)}
                  placeholder="-----BEGIN OPENSSH PRIVATE KEY-----"
                  rows={4}
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2.5 text-sm text-white font-mono placeholder:text-zinc-500 focus:border-violet-500 focus:outline-none resize-none"
                />
              </div>
            )}
          </div>
        )}

        {/* Step 3: Verify */}
        {step === 3 && (
          <div className="space-y-6 text-center py-8">
            {!verifying && !verified && (
              <>
                <Shield className="mx-auto h-12 w-12 text-zinc-500" />
                <div>
                  <h2 className="text-lg font-semibold text-white">Verify Connection</h2>
                  <p className="text-sm text-zinc-400 mt-1">We'll test SSH connectivity to your server.</p>
                </div>
                <Button onClick={handleVerify} className="bg-violet-600 hover:bg-violet-700 text-white">
                  Test Connection
                </Button>
              </>
            )}
            {verifying && (
              <>
                <Loader2 className="mx-auto h-12 w-12 text-violet-400 animate-spin" />
                <div>
                  <h2 className="text-lg font-semibold text-white">Verifying...</h2>
                  <p className="text-sm text-zinc-400 mt-1">Testing SSH connection and server access</p>
                </div>
                <div className="space-y-2 text-left max-w-sm mx-auto">
                  <div className="flex items-center gap-2 text-sm text-zinc-400">
                    <Loader2 className="h-3 w-3 animate-spin text-violet-400" />
                    Establishing SSH connection...
                  </div>
                </div>
              </>
            )}
            {verified && (
              <>
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20">
                  <Check className="h-6 w-6 text-emerald-400" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-white">Connection Verified!</h2>
                  <p className="text-sm text-zinc-400 mt-1">SSH connection successful. Server is reachable.</p>
                </div>
                <div className="rounded-lg bg-zinc-800 p-4 text-left max-w-sm mx-auto text-xs font-mono text-zinc-400 space-y-1">
                  <p>✓ SSH port 22 open</p>
                  <p>✓ Authentication successful</p>
                  <p>✓ OS: Ubuntu 22.04 LTS</p>
                  <p>✓ Architecture: x86_64</p>
                  <p>✓ Available disk: 37.2 GB</p>
                </div>
              </>
            )}
          </div>
        )}

        {/* Step 4: Install */}
        {step === 4 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white">Install Dependencies</h2>
            <p className="text-sm text-zinc-400">Setting up Docker, Node.js, and OpenClaw on your server.</p>

            {!installing && installLog.length === 0 && (
              <Button onClick={handleInstall} className="bg-violet-600 hover:bg-violet-700 text-white">
                <Terminal className="mr-2 h-4 w-4" />
                Start Installation
              </Button>
            )}

            {installLog.length > 0 && (
              <div className="rounded-lg bg-black border border-zinc-800 p-4 font-mono text-xs text-zinc-400 max-h-[400px] overflow-auto">
                {installLog.map((line, i) => (
                  <div
                    key={i}
                    className={cn(
                      line.startsWith("✅") ? "text-emerald-400 font-semibold" :
                      line.startsWith("  ✓") ? "text-emerald-400" :
                      line.startsWith("→") ? "text-violet-400" :
                      "text-zinc-500"
                    )}
                  >
                    {line || "\u00A0"}
                  </div>
                ))}
                {installing && <Loader2 className="h-3 w-3 animate-spin text-violet-400 mt-2" />}
              </div>
            )}
          </div>
        )}

        {/* Step 5: Ready */}
        {step === 5 && (
          <div className="space-y-6 text-center py-8">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20">
              <Check className="h-8 w-8 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Server Ready! 🚀</h2>
              <p className="text-sm text-zinc-400 mt-2">Your server is connected and ready for agent deployment.</p>
            </div>
            <div className="flex items-center justify-center gap-3">
              <Link href="/servers">
                <Button variant="outline" className="border-zinc-700 text-zinc-400 hover:text-white">
                  View All Servers
                </Button>
              </Link>
              <Link href="/deploy">
                <Button className="bg-violet-600 hover:bg-violet-700 text-white">
                  Deploy an Agent
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      {step < 5 && (
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={() => setStep(step - 1)}
            disabled={step === 1}
            className="border-zinc-700 text-zinc-400 hover:text-white"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <Button
            onClick={() => {
              if (step === 3 && !verified) return;
              if (step === 4 && !installDone) return;
              setStep(step + 1);
            }}
            disabled={!canNext()}
            className="bg-violet-600 hover:bg-violet-700 text-white disabled:opacity-50"
          >
            {step === 4 ? "Finish" : "Next"}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
