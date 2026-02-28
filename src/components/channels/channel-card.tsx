"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ConnectionStatus } from "./connection-status";
import { cn } from "@/lib/utils";
import {
  MessageCircle,
  Phone,
  Hash,
  Signal,
  MessagesSquare,
  ExternalLink,
  Settings2,
} from "lucide-react";

export type ChannelType = "telegram" | "whatsapp" | "discord" | "signal" | "slack";

interface ChannelCardProps {
  channel: ChannelType;
  status: "connected" | "disconnected" | "connecting" | "error";
  accountInfo?: string;
  onDisconnect?: () => void;
}

const channelConfig: Record<ChannelType, { name: string; icon: React.ElementType; color: string; bg: string }> = {
  telegram: { name: "Telegram", icon: MessageCircle, color: "text-sky-400", bg: "bg-sky-500/10" },
  whatsapp: { name: "WhatsApp", icon: Phone, color: "text-emerald-400", bg: "bg-emerald-500/10" },
  discord: { name: "Discord", icon: Hash, color: "text-indigo-400", bg: "bg-indigo-500/10" },
  signal: { name: "Signal", icon: Signal, color: "text-blue-400", bg: "bg-blue-500/10" },
  slack: { name: "Slack", icon: MessagesSquare, color: "text-amber-400", bg: "bg-amber-500/10" },
};

export function ChannelCard({ channel, status, accountInfo, onDisconnect }: ChannelCardProps) {
  const config = channelConfig[channel];
  const Icon = config.icon;
  const isConnected = status === "connected";

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 hover:border-zinc-700 transition-all group">
      <div className="flex items-start justify-between mb-4">
        <div className={cn("w-11 h-11 rounded-lg flex items-center justify-center", config.bg)}>
          <Icon className={cn("w-5 h-5", config.color)} />
        </div>
        <ConnectionStatus status={status} />
      </div>

      <h3 className="text-white font-semibold text-base mb-1">{config.name}</h3>
      {accountInfo && (
        <p className="text-sm text-zinc-400 mb-4 truncate">{accountInfo}</p>
      )}
      {!accountInfo && <p className="text-sm text-zinc-500 mb-4">Not configured</p>}

      <div className="flex gap-2">
        {isConnected ? (
          <>
            <Link href={`/channels/${channel}`} className="flex-1">
              <Button variant="outline" size="sm" className="w-full border-zinc-700 text-zinc-300 hover:text-white">
                <Settings2 className="w-3.5 h-3.5 mr-1.5" />
                Settings
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="sm"
              onClick={onDisconnect}
              className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
            >
              Disconnect
            </Button>
          </>
        ) : (
          <Link href={`/channels/${channel}`} className="flex-1">
            <Button size="sm" className="w-full bg-violet-600 hover:bg-violet-700 text-white">
              <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
              Connect
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
}
