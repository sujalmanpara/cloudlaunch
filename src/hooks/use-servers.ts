import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api-client';

export interface Server {
  id: string;
  name: string;
  status: 'running' | 'stopped' | 'deploying' | 'error';
  planId: string;
  provider: string;
  region: string;
  ip?: string;
  openclawVersion: string;
  cpu: number;
  memory: number;
  disk: number;
  uptime: number;
  createdAt: string;
}

export interface ServerHealth {
  cpu: number;
  memoryUsed: number;
  memoryTotal: number;
  diskUsed: number;
  diskTotal: number;
  networkIn: number;
  networkOut: number;
  agentStatus: 'online' | 'offline';
  lastPing: string;
}

const KEYS = {
  all: ['servers'] as const,
  one: (id: string) => ['servers', id] as const,
  health: (id: string) => ['servers', id, 'health'] as const,
};

/** Fetch all servers for the current user */
export function useServers() {
  return useQuery({
    queryKey: KEYS.all,
    queryFn: () => api.get<Server[]>('/servers'),
  });
}

/** Fetch a single server */
export function useServer(id: string) {
  return useQuery({
    queryKey: KEYS.one(id),
    queryFn: () => api.get<Server>(`/servers/${id}`),
    enabled: !!id,
  });
}

/** Fetch server health metrics (polls every 30s) */
export function useServerHealth(id: string) {
  return useQuery({
    queryKey: KEYS.health(id),
    queryFn: () => api.get<ServerHealth>(`/servers/${id}/health`),
    enabled: !!id,
    refetchInterval: 30_000,
  });
}

/** Create a new server */
export function useCreateServer() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Server>) => api.post<Server>('/servers', data),
    onSuccess: () => qc.invalidateQueries({ queryKey: KEYS.all }),
  });
}

/** Update a server */
export function useUpdateServer() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...data }: Partial<Server> & { id: string }) =>
      api.patch<Server>(`/servers/${id}`, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: KEYS.all });
      qc.invalidateQueries({ queryKey: KEYS.one(id) });
    },
  });
}

/** Delete a server */
export function useDeleteServer() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.delete(`/servers/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: KEYS.all }),
  });
}

/** Restart a server */
export function useRestartServer() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.post(`/servers/${id}/restart`),
    onSuccess: (_, id) => qc.invalidateQueries({ queryKey: KEYS.one(id) }),
  });
}
