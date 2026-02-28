import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api-client';

export interface Backup {
  id: string;
  serverId: string;
  type: 'manual' | 'auto';
  status: 'completed' | 'in-progress' | 'failed';
  size: number;
  createdAt: string;
}

const KEYS = {
  byServer: (serverId: string) => ['backups', serverId] as const,
};

/** Fetch backups for a server */
export function useBackups(serverId: string) {
  return useQuery({
    queryKey: KEYS.byServer(serverId),
    queryFn: () => api.get<Backup[]>(`/servers/${serverId}/backups`),
    enabled: !!serverId,
  });
}

/** Create a manual backup */
export function useCreateBackup() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (serverId: string) => api.post<Backup>(`/servers/${serverId}/backups`),
    onSuccess: (_, serverId) => qc.invalidateQueries({ queryKey: KEYS.byServer(serverId) }),
  });
}

/** Restore from a backup */
export function useRestoreBackup() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ serverId, backupId }: { serverId: string; backupId: string }) =>
      api.post(`/servers/${serverId}/backups/${backupId}/restore`),
    onSuccess: (_, { serverId }) => qc.invalidateQueries({ queryKey: KEYS.byServer(serverId) }),
  });
}

/** Delete a backup */
export function useDeleteBackup() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ serverId, backupId }: { serverId: string; backupId: string }) =>
      api.delete(`/servers/${serverId}/backups/${backupId}`),
    onSuccess: (_, { serverId }) => qc.invalidateQueries({ queryKey: KEYS.byServer(serverId) }),
  });
}
