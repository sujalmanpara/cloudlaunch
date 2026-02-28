import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api-client';

export interface Skill {
  id: string;
  name: string;
  description: string;
  author: string;
  version: string;
  category: string;
  downloads: number;
  rating: number;
  icon?: string;
  tags: string[];
  price: number;
  installed?: boolean;
}

const KEYS = {
  all: ['marketplace'] as const,
  search: (q: string, cat?: string) => ['marketplace', 'search', q, cat] as const,
  installed: (serverId: string) => ['marketplace', 'installed', serverId] as const,
  detail: (id: string) => ['marketplace', id] as const,
};

/** Browse marketplace skills */
export function useMarketplace(query = '', category?: string) {
  return useQuery({
    queryKey: KEYS.search(query, category),
    queryFn: () => api.get<Skill[]>('/marketplace/skills', { params: { q: query, category } }),
  });
}

/** Get installed skills for a server */
export function useInstalledSkills(serverId: string) {
  return useQuery({
    queryKey: KEYS.installed(serverId),
    queryFn: () => api.get<Skill[]>(`/servers/${serverId}/skills`),
    enabled: !!serverId,
  });
}

/** Get skill detail */
export function useSkillDetail(id: string) {
  return useQuery({
    queryKey: KEYS.detail(id),
    queryFn: () => api.get<Skill>(`/marketplace/skills/${id}`),
    enabled: !!id,
  });
}

/** Install a skill on a server */
export function useInstallSkill() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ serverId, skillId }: { serverId: string; skillId: string }) =>
      api.post(`/servers/${serverId}/skills/${skillId}/install`),
    onSuccess: (_, { serverId }) => qc.invalidateQueries({ queryKey: KEYS.installed(serverId) }),
  });
}

/** Uninstall a skill */
export function useUninstallSkill() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ serverId, skillId }: { serverId: string; skillId: string }) =>
      api.delete(`/servers/${serverId}/skills/${skillId}`),
    onSuccess: (_, { serverId }) => qc.invalidateQueries({ queryKey: KEYS.installed(serverId) }),
  });
}
