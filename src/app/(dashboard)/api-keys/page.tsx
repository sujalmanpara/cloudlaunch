"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Key, Plus, Copy, Trash2, Check } from "lucide-react";

interface ApiKey {
  id: string;
  name: string;
  prefix: string;
  lastUsed: string;
  created: string;
  permissions: string[];
}

const mockKeys: ApiKey[] = [
  { id: "1", name: "Production API", prefix: "cl_live_a3f8...", lastUsed: "2m ago", created: "Jan 15, 2026", permissions: ["read", "write", "deploy"] },
  { id: "2", name: "Staging", prefix: "cl_test_7b2d...", lastUsed: "1d ago", created: "Feb 1, 2026", permissions: ["read", "write"] },
  { id: "3", name: "CI/CD Pipeline", prefix: "cl_live_9e4c...", lastUsed: "5h ago", created: "Feb 10, 2026", permissions: ["deploy"] },
];

const permissionOptions = [
  { id: "read", label: "Read", desc: "View agents and metrics" },
  { id: "write", label: "Write", desc: "Modify agent configs" },
  { id: "deploy", label: "Deploy", desc: "Deploy and manage agents" },
  { id: "billing", label: "Billing", desc: "View billing info" },
];

export default function ApiKeysPage() {
  const [keys, setKeys] = useState(mockKeys);
  const [newKeyName, setNewKeyName] = useState("");
  const [newKeyPerms, setNewKeyPerms] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const togglePerm = (id: string) => {
    setNewKeyPerms((prev) => prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]);
  };

  const createKey = () => {
    if (!newKeyName) return;
    const newKey: ApiKey = {
      id: String(Date.now()),
      name: newKeyName,
      prefix: `cl_live_${Math.random().toString(36).slice(2, 6)}...`,
      lastUsed: "Never",
      created: "Just now",
      permissions: newKeyPerms,
    };
    setKeys([newKey, ...keys]);
    setNewKeyName("");
    setNewKeyPerms([]);
    setDialogOpen(false);
  };

  const revokeKey = (id: string) => {
    setKeys(keys.filter((k) => k.id !== id));
  };

  const copyKey = (id: string) => {
    navigator.clipboard.writeText("cl_live_full_key_here");
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">API Keys</h1>
          <p className="text-sm text-zinc-400">Manage API keys for programmatic access</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-emerald-600 hover:bg-emerald-500 text-white">
              <Plus className="w-4 h-4 mr-2" />
              Create Key
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-zinc-900 border-zinc-800 text-white">
            <DialogHeader>
              <DialogTitle>Create New API Key</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-2">
              <div className="space-y-2">
                <Label className="text-zinc-300">Key Name</Label>
                <Input
                  placeholder="e.g. Production API"
                  value={newKeyName}
                  onChange={(e) => setNewKeyName(e.target.value)}
                  className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500"
                />
              </div>
              <div className="space-y-3">
                <Label className="text-zinc-300">Permissions</Label>
                {permissionOptions.map((perm) => (
                  <div key={perm.id} className="flex items-start gap-3">
                    <Checkbox
                      checked={newKeyPerms.includes(perm.id)}
                      onCheckedChange={() => togglePerm(perm.id)}
                      className="border-zinc-600 data-[state=checked]:bg-emerald-600 data-[state=checked]:border-emerald-600 mt-0.5"
                    />
                    <div>
                      <p className="text-sm text-white">{perm.label}</p>
                      <p className="text-xs text-zinc-500">{perm.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button onClick={createKey} disabled={!newKeyName} className="w-full bg-emerald-600 hover:bg-emerald-500 text-white">
                Create Key
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Keys List */}
      <Card className="bg-zinc-900 border-zinc-800">
        <CardContent className="p-0">
          {keys.length === 0 ? (
            <div className="p-12 text-center">
              <Key className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-white mb-2">No API keys</h3>
              <p className="text-sm text-zinc-400">Create your first API key to get started.</p>
            </div>
          ) : (
            <div className="divide-y divide-zinc-800">
              {keys.map((key) => (
                <div key={key.id} className="flex items-center justify-between p-4 hover:bg-zinc-800/50 transition-colors">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <Key className="w-4 h-4 text-zinc-500" />
                      <span className="font-medium text-white text-sm">{key.name}</span>
                    </div>
                    <div className="flex items-center gap-3 mt-1">
                      <code className="text-xs text-zinc-400 bg-zinc-800 px-1.5 py-0.5 rounded">{key.prefix}</code>
                      <span className="text-xs text-zinc-500">Last used: {key.lastUsed}</span>
                      <span className="text-xs text-zinc-500">Created: {key.created}</span>
                    </div>
                    <div className="flex gap-1.5 mt-2">
                      {key.permissions.map((p) => (
                        <Badge key={p} variant="outline" className="text-xs bg-zinc-800 border-zinc-700 text-zinc-400">
                          {p}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-zinc-500 hover:text-white"
                      onClick={() => copyKey(key.id)}
                    >
                      {copiedId === key.id ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-zinc-500 hover:text-red-400"
                      onClick={() => revokeKey(key.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
