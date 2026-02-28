import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api-client';

export interface AdminStats {
  totalUsers: number;
  activeUsers: number;
  totalServers: number;
  runningServers: number;
  totalRevenue: number;
  mrr: number;
  churnRate: number;
  newSignupsToday: number;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  plan: string;
  servers: number;
  status: 'active' | 'suspended' | 'banned';
  createdAt: string;
  lastLogin?: string;
}

const KEYS = {
  stats: ['admin', 'stats'] as const,
  users: (page: number) => ['admin', 'users', page] as const,
  user: (id: string) => ['admin', 'users', 'detail', id] as const,
};

/** Fetch admin dashboard stats */
export function useAdminStats() {
  return useQuery({
    queryKey: KEYS.stats,
    queryFn: () => api.get<AdminStats>('/admin/stats'),
    refetchInterval: 60_000,
  });
}

/** Fetch paginated users list */
export function useAdminUsers(page = 1) {
  return useQuery({
    queryKey: KEYS.users(page),
    queryFn: () => api.get<{ users: AdminUser[]; total: number }>('/admin/users', { params: { page } }),
  });
}

/** Suspend/ban/activate a user */
export function useUpdateUserStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: AdminUser['status'] }) =>
      api.patch(`/admin/users/${id}`, { status }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin', 'users'] }),
  });
}

/** Impersonate a user (admin only) */
export function useImpersonateUser() {
  return useMutation({
    mutationFn: (userId: string) => api.post<{ token: string }>(`/admin/users/${userId}/impersonate`),
  });
}
