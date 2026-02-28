import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api-client';

export interface UpdateInfo {
  currentVersion: string;
  latestVersion: string;
  updateAvailable: boolean;
  changelog: string;
  releaseDate: string;
}

const KEYS = {
  check: (serverId: string) => ['updates', serverId] as const,
};

/** Check for OpenClaw version updates on a server */
export function useCheckUpdates(serverId: string) {
  return useQuery({
    queryKey: KEYS.check(serverId),
    queryFn: () => api.get<UpdateInfo>(`/servers/${serverId}/updates`),
    enabled: !!serverId,
    staleTime: 5 * 60_000,
  });
}

/** Trigger an update on a server */
export function useApplyUpdate() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ serverId, version }: { serverId: string; version: string }) =>
      api.post(`/servers/${serverId}/updates`, { version }),
    onSuccess: (_, { serverId }) => qc.invalidateQueries({ queryKey: KEYS.check(serverId) }),
  });
}
