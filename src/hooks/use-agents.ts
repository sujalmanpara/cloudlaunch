import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export interface Agent {
  id: string;
  name: string;
  status: "online" | "offline" | "deploying" | "error";
  vpsHost: string;
  region: string;
  plan: string;
  cpu: number;
  memory: number;
  uptime: number;
  createdAt: string;
  lastDeployedAt?: string;
}

async function fetchApi<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`/api${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export function useAgents() {
  return useQuery<Agent[]>({
    queryKey: ["agents"],
    queryFn: () => fetchApi("/agents"),
  });
}

export function useAgent(id: string) {
  return useQuery<Agent>({
    queryKey: ["agents", id],
    queryFn: () => fetchApi(`/agents/${id}`),
    enabled: !!id,
  });
}

export function useCreateAgent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { name: string; region: string; plan: string }) =>
      fetchApi("/agents", { method: "POST", body: JSON.stringify(data) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["agents"] }),
  });
}

export function useDeleteAgent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => fetchApi(`/agents/${id}`, { method: "DELETE" }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["agents"] }),
  });
}

export function useDeployAgent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => fetchApi(`/agents/${id}/deploy`, { method: "POST" }),
    onSuccess: (_, id) => qc.invalidateQueries({ queryKey: ["agents", id] }),
  });
}

export function useAgentMetrics(id: string) {
  return useQuery({
    queryKey: ["agents", id, "metrics"],
    queryFn: () => fetchApi(`/agents/${id}/metrics`),
    enabled: !!id,
    refetchInterval: 30000,
  });
}
