import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api-client';

export interface Channel {
  id: string;
  serverId: string;
  type: 'telegram' | 'discord' | 'whatsapp' | 'slack' | 'web';
  name: string;
  status: 'connected' | 'disconnected' | 'error';
  config: Record<string, string>;
  connectedAt?: string;
}

const KEYS = {
  byServer: (serverId: string) => ['channels', serverId] as const,
};

/** Fetch all channels for a server */
export function useChannels(serverId: string) {
  return useQuery({
    queryKey: KEYS.byServer(serverId),
    queryFn: () => api.get<Channel[]>(`/servers/${serverId}/channels`),
    enabled: !!serverId,
    refetchInterval: 60_000,
  });
}

/** Connect a new channel */
export function useConnectChannel() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ serverId, ...data }: { serverId: string; type: string; config: Record<string, string> }) =>
      api.post<Channel>(`/servers/${serverId}/channels`, data),
    onSuccess: (_, { serverId }) => qc.invalidateQueries({ queryKey: KEYS.byServer(serverId) }),
  });
}

/** Disconnect a channel */
export function useDisconnectChannel() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ serverId, channelId }: { serverId: string; channelId: string }) =>
      api.delete(`/servers/${serverId}/channels/${channelId}`),
    onSuccess: (_, { serverId }) => qc.invalidateQueries({ queryKey: KEYS.byServer(serverId) }),
  });
}

/** Test channel connection */
export function useTestChannel() {
  return useMutation({
    mutationFn: ({ serverId, channelId }: { serverId: string; channelId: string }) =>
      api.post<{ ok: boolean; latency: number }>(`/servers/${serverId}/channels/${channelId}/test`),
  });
}
