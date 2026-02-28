"use client";

import { useState, useCallback, useEffect } from "react";
import {
  Sparkles,
  Server,
  Bot,
  MessageSquare,
  PartyPopper,
  ArrowRight,
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
} from "lucide-react";
import { StepIndicator } from "@/components/onboarding/step-indicator";

interface Step {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const STEPS: Step[] = [
  {
    id: "welcome",
    title: "Welcome to CloudLaunch",
    description: "Let's get your AI agent running in the cloud",
    icon: <Sparkles className="w-6 h-6" />,
  },
  {
    id: "vps",
    title: "Connect Your VPS",
    description: "Link a server to deploy your agent",
    icon: <Server className="w-6 h-6" />,
  },
  {
    id: "deploy",
    title: "Deploy Your Agent",
    description: "Configure and launch your first agent",
    icon: <Bot className="w-6 h-6" />,
  },
  {
    id: "channel",
    title: "Connect a Channel",
    description: "Wire up Telegram, Discord, or Slack",
    icon: <MessageSquare className="w-6 h-6" />,
  },
  {
    id: "done",
    title: "You're Live!",
    description: "Your agent is deployed and ready",
    icon: <PartyPopper className="w-6 h-6" />,
  },
];

function ConfettiEffect() {
  const colors = [
    "bg-purple-500",
    "bg-violet-400",
    "bg-indigo-400",
    "bg-pink-400",
    "bg-amber-400",
    "bg-emerald-400",
    "bg-blue-400",
  ];
  const pieces = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    color: colors[i % colors.length],
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 2}s`,
    size: `${Math.random() * 8 + 4}px`,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {pieces.map((p) => (
        <div
          key={p.id}
          className={`absolute confetti-piece rounded-sm ${p.color}`}
          style={{
            left: p.left,
            animationDelay: p.delay,
            width: p.size,
            height: p.size,
          }}
        />
      ))}
    </div>
  );
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = useCallback(() => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [text]);
  return (
    <button
      onClick={copy}
      className="p-1.5 rounded hover:bg-white/10 transition-colors"
    >
      {copied ? (
        <Check className="w-4 h-4 text-green-400" />
      ) : (
        <Copy className="w-4 h-4 text-muted-foreground" />
      )}
    </button>
  );
}

function CodeBlock({ code, lang = "bash" }: { code: string; lang?: string }) {
  return (
    <div className="relative rounded-lg bg-black/40 border border-white/10 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/10">
        <span className="text-xs text-muted-foreground font-mono">{lang}</span>
        <CopyButton text={code} />
      </div>
      <pre className="p-4 overflow-x-auto text-sm font-mono text-green-400">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [sshHost, setSshHost] = useState("");
  const [sshUser, setSshUser] = useState("root");
  const [agentName, setAgentName] = useState("");
  const [selectedChannel, setSelectedChannel] = useState<string>("");
  const [channelToken, setChannelToken] = useState("");

  useEffect(() => {
    if (currentStep === 4) {
      setShowConfetti(true);
      const timer = setTimeout(() => setShowConfetti(false), 4000);
      return () => clearTimeout(timer);
    }
  }, [currentStep]);

  function next() {
    if (currentStep < STEPS.length - 1) setCurrentStep((s) => s + 1);
  }
  function prev() {
    if (currentStep > 0) setCurrentStep((s) => s - 1);
  }

  const canProceed = (): boolean => {
    switch (currentStep) {
      case 0:
        return true;
      case 1:
        return sshHost.length > 0;
      case 2:
        return agentName.length > 0;
      case 3:
        return selectedChannel.length > 0 && channelToken.length > 0;
      case 4:
        return true;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {showConfetti && <ConfettiEffect />}

      {/* Top progress */}
      <div className="border-b border-border px-6 py-4">
        <StepIndicator
          steps={STEPS.map((s) => ({ id: s.id, title: s.title }))}
          currentStep={currentStep}
        />
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-2xl">
          {/* Step 0: Welcome */}
          {currentStep === 0 && (
            <div className="text-center space-y-6">
              <div className="inline-flex p-4 rounded-2xl bg-primary/10 glow-md">
                <Sparkles className="w-12 h-12 text-primary" />
              </div>
              <h1 className="text-4xl font-bold gradient-text">
                Welcome to CloudLaunch
              </h1>
              <p className="text-lg text-muted-foreground max-w-md mx-auto">
                In the next few minutes, you&apos;ll have an AI agent running in
                the cloud — accessible from anywhere, always online.
              </p>
              <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto text-left">
                {[
                  { icon: "⚡", label: "Deploy in 2 min" },
                  { icon: "🔒", label: "Secure by default" },
                  { icon: "📡", label: "Always online" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="glass-card p-4 text-center space-y-2"
                  >
                    <span className="text-2xl">{item.icon}</span>
                    <p className="text-sm text-muted-foreground">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 1: Connect VPS */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <div className="inline-flex p-3 rounded-xl bg-blue-500/10 mb-4">
                  <Server className="w-8 h-8 text-blue-400" />
                </div>
                <h2 className="text-2xl font-bold text-foreground">
                  Connect Your VPS
                </h2>
                <p className="text-muted-foreground mt-1">
                  Enter your server details and we&apos;ll handle the rest
                </p>
              </div>

              <div className="glass-card p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    SSH Host / IP
                  </label>
                  <input
                    type="text"
                    value={sshHost}
                    onChange={(e) => setSshHost(e.target.value)}
                    placeholder="192.168.1.100 or myserver.com"
                    className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    SSH User
                  </label>
                  <input
                    type="text"
                    value={sshUser}
                    onChange={(e) => setSshUser(e.target.value)}
                    placeholder="root"
                    className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="glass-card p-6 space-y-3">
                <h3 className="text-sm font-medium text-foreground">
                  Or install manually:
                </h3>
                <CodeBlock
                  code={`curl -fsSL https://cloudlaunch.dev/install.sh | bash\ncloudlaunch connect --token YOUR_TOKEN`}
                />
              </div>
            </div>
          )}

          {/* Step 2: Deploy Agent */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <div className="inline-flex p-3 rounded-xl bg-purple-500/10 mb-4">
                  <Bot className="w-8 h-8 text-purple-400" />
                </div>
                <h2 className="text-2xl font-bold text-foreground">
                  Deploy Your Agent
                </h2>
                <p className="text-muted-foreground mt-1">
                  Name your agent and choose a configuration
                </p>
              </div>

              <div className="glass-card p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Agent Name
                  </label>
                  <input
                    type="text"
                    value={agentName}
                    onChange={(e) => setAgentName(e.target.value)}
                    placeholder="my-assistant"
                    className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Model
                  </label>
                  <select className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
                    <option>Claude Sonnet 4 (Recommended)</option>
                    <option>Claude Opus 4</option>
                    <option>GPT-4o</option>
                    <option>Gemini 2.5 Pro</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Template
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      {
                        name: "Personal Assistant",
                        desc: "General purpose helper",
                        emoji: "🤖",
                      },
                      {
                        name: "Customer Support",
                        desc: "Handle tickets & FAQs",
                        emoji: "💬",
                      },
                      {
                        name: "Dev Assistant",
                        desc: "Code review & deployment",
                        emoji: "👨‍💻",
                      },
                      {
                        name: "Blank Canvas",
                        desc: "Start from scratch",
                        emoji: "📝",
                      },
                    ].map((t) => (
                      <button
                        key={t.name}
                        className="p-4 rounded-lg bg-secondary/50 border border-border hover:border-primary/50 transition-colors text-left"
                      >
                        <span className="text-xl">{t.emoji}</span>
                        <p className="font-medium text-sm text-foreground mt-1">
                          {t.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {t.desc}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Connect Channel */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <div className="inline-flex p-3 rounded-xl bg-green-500/10 mb-4">
                  <MessageSquare className="w-8 h-8 text-green-400" />
                </div>
                <h2 className="text-2xl font-bold text-foreground">
                  Connect a Channel
                </h2>
                <p className="text-muted-foreground mt-1">
                  Choose where your agent will communicate
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: "telegram", name: "Telegram", emoji: "📱" },
                  { id: "discord", name: "Discord", emoji: "🎮" },
                  { id: "slack", name: "Slack", emoji: "💼" },
                ].map((ch) => (
                  <button
                    key={ch.id}
                    onClick={() => setSelectedChannel(ch.id)}
                    className={`glass-card p-6 text-center transition-all ${
                      selectedChannel === ch.id
                        ? "border-primary glow-sm"
                        : "hover:border-white/20"
                    }`}
                  >
                    <span className="text-3xl">{ch.emoji}</span>
                    <p className="font-medium text-foreground mt-2">
                      {ch.name}
                    </p>
                  </button>
                ))}
              </div>

              {selectedChannel && (
                <div className="glass-card p-6 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Bot Token
                    </label>
                    <input
                      type="password"
                      value={channelToken}
                      onChange={(e) => setChannelToken(e.target.value)}
                      placeholder={`Paste your ${selectedChannel} bot token`}
                      className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary font-mono"
                    />
                  </div>
                  <a
                    href="#"
                    className="text-sm text-primary hover:underline flex items-center gap-1"
                  >
                    How to get a {selectedChannel} bot token
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>
          )}

          {/* Step 4: Done */}
          {currentStep === 4 && (
            <div className="text-center space-y-6">
              <div className="inline-flex p-4 rounded-2xl bg-green-500/10 glow-md">
                <PartyPopper className="w-12 h-12 text-green-400" />
              </div>
              <h1 className="text-4xl font-bold gradient-text">
                You&apos;re Live! 🎉
              </h1>
              <p className="text-lg text-muted-foreground max-w-md mx-auto">
                Your agent <strong>&quot;{agentName || "my-assistant"}&quot;</strong> is deployed and
                connected to{" "}
                <strong>{selectedChannel || "your channel"}</strong>. Start
                chatting!
              </p>
              <div className="glass-card p-6 max-w-md mx-auto space-y-3 text-left">
                <h3 className="font-semibold text-foreground">Next steps:</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-400" />
                    Customize your agent&apos;s personality (SOUL.md)
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-400" />
                    Install skills from the marketplace
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-400" />
                    Set up automated backups
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-400" />
                    Invite team members
                  </li>
                </ul>
              </div>
              <a
                href="/dashboard"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium"
              >
                Go to Dashboard
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Navigation */}
      {currentStep < 4 && (
        <div className="border-t border-border px-6 py-4 flex items-center justify-between">
          <button
            onClick={prev}
            disabled={currentStep === 0}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <button
            onClick={next}
            disabled={!canProceed()}
            className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
          >
            {currentStep === 3 ? "Deploy & Finish" : "Continue"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
