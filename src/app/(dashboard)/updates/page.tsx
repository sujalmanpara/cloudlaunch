"use client";

import { useState } from "react";
import {
  Package,
  Download,
  RotateCcw,
  Check,
  ChevronDown,
  ChevronUp,
  Shield,
  Zap,
  Bug,
  Clock,
  AlertTriangle,
} from "lucide-react";

interface UpdateVersion {
  version: string;
  current?: boolean;
  date: string;
  type: "major" | "minor" | "patch";
  changelog: ChangelogEntry[];
}

interface ChangelogEntry {
  type: "feature" | "fix" | "security" | "performance";
  description: string;
}

const VERSIONS: UpdateVersion[] = [
  {
    version: "2.4.0",
    date: "2026-02-27",
    type: "minor",
    changelog: [
      { type: "feature", description: "Telegram voice message support with ElevenLabs TTS" },
      { type: "feature", description: "Multi-agent swarm orchestration (hive-mind skill)" },
      { type: "feature", description: "Browser automation with OpenClaw Browser Relay" },
      { type: "performance", description: "40% faster agent startup time" },
      { type: "fix", description: "Fixed memory leak in long-running sessions" },
      { type: "security", description: "Updated dependencies to patch CVE-2026-1234" },
    ],
  },
  {
    version: "2.3.2",
    current: true,
    date: "2026-02-15",
    type: "patch",
    changelog: [
      { type: "fix", description: "Fixed Discord reconnection on network interruption" },
      { type: "fix", description: "Corrected timezone handling in cron scheduler" },
      { type: "performance", description: "Reduced memory usage by 15%" },
    ],
  },
  {
    version: "2.3.1",
    date: "2026-02-08",
    type: "patch",
    changelog: [
      { type: "fix", description: "Fixed heartbeat polling interval regression" },
      { type: "security", description: "Patched XSS vulnerability in canvas renderer" },
    ],
  },
  {
    version: "2.3.0",
    date: "2026-01-28",
    type: "minor",
    changelog: [
      { type: "feature", description: "Skill marketplace with one-click install" },
      { type: "feature", description: "Google Workspace integration (Gmail, Calendar, Drive)" },
      { type: "feature", description: "Automated backup scheduling" },
      { type: "performance", description: "Streaming responses for faster perceived latency" },
      { type: "fix", description: "Fixed file upload handling for large attachments" },
    ],
  },
];

const ENTRY_ICONS: Record<string, React.ReactNode> = {
  feature: <Zap className="w-3.5 h-3.5 text-purple-400" />,
  fix: <Bug className="w-3.5 h-3.5 text-amber-400" />,
  security: <Shield className="w-3.5 h-3.5 text-red-400" />,
  performance: <Zap className="w-3.5 h-3.5 text-green-400" />,
};

export default function UpdatesPage() {
  const [updating, setUpdating] = useState(false);
  const [expandedVersion, setExpandedVersion] = useState<string>("2.4.0");
  const [rollingBack, setRollingBack] = useState<string | null>(null);

  const latestAvailable = VERSIONS[0];
  const currentVersion = VERSIONS.find((v) => v.current);
  const hasUpdate = latestAvailable.version !== currentVersion?.version;

  function handleUpdate() {
    setUpdating(true);
    setTimeout(() => setUpdating(false), 3000);
  }

  function handleRollback(version: string) {
    setRollingBack(version);
    setTimeout(() => setRollingBack(null), 3000);
  }

  return (
    <div className="min-h-screen bg-background p-6 lg:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-primary/10">
            <Package className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Updates</h1>
            <p className="text-sm text-muted-foreground">
              Manage OpenClaw versions and updates
            </p>
          </div>
        </div>

        {/* Update Banner */}
        {hasUpdate ? (
          <div className="glass-card p-6 border-primary/30 glow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-primary/10">
                  <Download className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-foreground">
                    OpenClaw v{latestAvailable.version} Available
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Released {latestAvailable.date} •{" "}
                    {latestAvailable.changelog.length} changes
                  </p>
                </div>
              </div>
              <button
                onClick={handleUpdate}
                disabled={updating}
                className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors font-medium"
              >
                {updating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Updating...
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    Update Now
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          <div className="glass-card p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-green-500/10">
                <Check className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <h2 className="font-semibold text-foreground">Up to date</h2>
                <p className="text-sm text-muted-foreground">
                  You&apos;re running OpenClaw v{currentVersion?.version}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Auto-update settings */}
        <div className="glass-card p-6">
          <h3 className="font-semibold text-foreground mb-4">Update Settings</h3>
          <div className="space-y-4">
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <p className="text-sm font-medium text-foreground">Auto-update patch versions</p>
                <p className="text-xs text-muted-foreground">Automatically apply bug fixes and security patches</p>
              </div>
              <div className="w-10 h-6 bg-primary rounded-full relative cursor-pointer">
                <div className="absolute right-0.5 top-0.5 w-5 h-5 bg-white rounded-full transition-transform" />
              </div>
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <p className="text-sm font-medium text-foreground">Update notifications</p>
                <p className="text-xs text-muted-foreground">Get notified when new versions are available</p>
              </div>
              <div className="w-10 h-6 bg-primary rounded-full relative cursor-pointer">
                <div className="absolute right-0.5 top-0.5 w-5 h-5 bg-white rounded-full transition-transform" />
              </div>
            </label>
          </div>
        </div>

        {/* Version History */}
        <div>
          <h3 className="font-semibold text-foreground mb-4">Version History</h3>
          <div className="space-y-3">
            {VERSIONS.map((ver) => (
              <div key={ver.version} className="glass-card overflow-hidden">
                <button
                  onClick={() =>
                    setExpandedVersion(
                      expandedVersion === ver.version ? "" : ver.version
                    )
                  }
                  className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-foreground">
                      v{ver.version}
                    </span>
                    {ver.current && (
                      <span className="px-2 py-0.5 rounded-full text-xs bg-green-500/10 text-green-400 font-medium">
                        Current
                      </span>
                    )}
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        ver.type === "major"
                          ? "bg-red-500/10 text-red-400"
                          : ver.type === "minor"
                            ? "bg-purple-500/10 text-purple-400"
                            : "bg-blue-500/10 text-blue-400"
                      }`}
                    >
                      {ver.type}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {ver.date}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {!ver.current && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRollback(ver.version);
                        }}
                        className="flex items-center gap-1 px-3 py-1 rounded-lg text-xs bg-secondary hover:bg-secondary/80 text-muted-foreground transition-colors"
                      >
                        {rollingBack === ver.version ? (
                          <div className="w-3 h-3 border-2 border-muted-foreground/30 border-t-muted-foreground rounded-full animate-spin" />
                        ) : (
                          <RotateCcw className="w-3 h-3" />
                        )}
                        Rollback
                      </button>
                    )}
                    {expandedVersion === ver.version ? (
                      <ChevronUp className="w-4 h-4 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-muted-foreground" />
                    )}
                  </div>
                </button>
                {expandedVersion === ver.version && (
                  <div className="px-4 pb-4 border-t border-border pt-3">
                    <ul className="space-y-2">
                      {ver.changelog.map((entry, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          {ENTRY_ICONS[entry.type]}
                          <span className="capitalize text-xs font-medium text-foreground/70 min-w-[80px]">
                            {entry.type}
                          </span>
                          <span>{entry.description}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Warning */}
        <div className="glass-card p-4 border-amber-500/20 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-foreground">Before updating</p>
            <p className="text-xs text-muted-foreground mt-1">
              We recommend creating a backup before major updates. Your agents will restart during the update process (typically 30-60 seconds of downtime).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
