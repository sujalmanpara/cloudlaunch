"use client";

import { useState } from "react";
import { ChannelCard, ChannelType } from "@/components/channels/channel-card";
import { Button } from "@/components/ui/button";
import { Plus, Radio } from "lucide-react";

interface ChannelData {
  channel: ChannelType;
  status: "connected" | "disconnected" | "connecting" | "error";
  accountInfo?: string;
}

const mockChannels: ChannelData[] = [
  { channel: "telegram", status: "connected", accountInfo: "@MyAgentBot" },
  { channel: "whatsapp", status: "disconnected" },
  { channel: "discord", status: "connected", accountInfo: "MyAgent#1234 • 3 servers" },
  { channel: "signal", status: "disconnected" },
  { channel: "slack", status: "disconnected" },
];

export default function ChannelsPage() {
  const [channels, setChannels] = useState<ChannelData[]>(mockChannels);

  const handleDisconnect = async (channel: ChannelType) => {
    // TODO: API call
    setChannels((prev) =>
      prev.map((c) =>
        c.channel === channel ? { ...c, status: "disconnected" as const, accountInfo: undefined } : c
      )
    );
  };

  const connectedCount = channels.filter((c) => c.status === "connected").length;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Radio className="w-6 h-6 text-violet-400" />
            Channels
          </h1>
          <p className="text-zinc-400 mt-1">
            {connectedCount} of {channels.length} channels connected
          </p>
        </div>
        <Button className="bg-violet-600 hover:bg-violet-700 text-white">
          <Plus className="w-4 h-4 mr-2" />
          Add Channel
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {channels.map((c) => (
          <ChannelCard
            key={c.channel}
            channel={c.channel}
            status={c.status}
            accountInfo={c.accountInfo}
            onDisconnect={() => handleDisconnect(c.channel)}
          />
        ))}
      </div>
    </div>
  );
}
