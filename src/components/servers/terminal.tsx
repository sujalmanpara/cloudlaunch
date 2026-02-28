"use client";

import { useEffect, useRef, useState } from "react";
import { Terminal as TerminalIcon, Maximize2, Minimize2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface TerminalProps {
  serverId: string;
  className?: string;
}

export function Terminal({ serverId, className }: TerminalProps) {
  const termRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [connected, setConnected] = useState(false);
  const [lines, setLines] = useState<string[]>([
    "\x1b[32m➜\x1b[0m Connecting to server...",
  ]);

  useEffect(() => {
    // In production, this would init xterm.js + WebSocket to /api/servers/{id}/terminal
    // For now, simulate connection
    const timer = setTimeout(() => {
      setConnected(true);
      setLines((prev) => [
        ...prev,
        "\x1b[32m✓\x1b[0m Connected via SSH",
        "",
        "\x1b[36mroot@cloudlaunch-vps\x1b[0m:\x1b[34m~\x1b[0m$ _",
      ]);
    }, 1500);
    return () => clearTimeout(timer);
  }, [serverId]);

  return (
    <div
      className={cn(
        "rounded-xl border border-zinc-800 bg-black overflow-hidden",
        isFullscreen && "fixed inset-4 z-50",
        className
      )}
    >
      {/* Title bar */}
      <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900/80 px-4 py-2">
        <div className="flex items-center gap-2">
          <TerminalIcon className="h-4 w-4 text-zinc-400" />
          <span className="text-xs font-medium text-zinc-400">SSH Terminal</span>
          <span className={cn(
            "h-2 w-2 rounded-full",
            connected ? "bg-emerald-400" : "bg-amber-400 animate-pulse"
          )} />
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 text-zinc-500 hover:text-white"
            onClick={() => setIsFullscreen(!isFullscreen)}
          >
            {isFullscreen ? <Minimize2 className="h-3 w-3" /> : <Maximize2 className="h-3 w-3" />}
          </Button>
        </div>
      </div>

      {/* Terminal body */}
      <div
        ref={termRef}
        className="p-4 font-mono text-sm text-zinc-300 min-h-[300px] max-h-[500px] overflow-auto"
      >
        {lines.map((line, i) => (
          <div key={i} dangerouslySetInnerHTML={{
            __html: line
              .replace(/\x1b\[32m/g, '<span class="text-emerald-400">')
              .replace(/\x1b\[36m/g, '<span class="text-cyan-400">')
              .replace(/\x1b\[34m/g, '<span class="text-blue-400">')
              .replace(/\x1b\[0m/g, '</span>')
          }} />
        ))}
      </div>

      {/* Input */}
      {connected && (
        <div className="border-t border-zinc-800 px-4 py-2">
          <input
            type="text"
            placeholder="Type a command..."
            className="w-full bg-transparent text-sm text-zinc-300 font-mono outline-none placeholder:text-zinc-600"
            onKeyDown={(e) => {
              if (e.key === "Enter" && e.currentTarget.value) {
                const cmd = e.currentTarget.value;
                setLines((prev) => [...prev, `$ ${cmd}`, `Executing: ${cmd}...`]);
                e.currentTarget.value = "";
              }
            }}
          />
        </div>
      )}
    </div>
  );
}
