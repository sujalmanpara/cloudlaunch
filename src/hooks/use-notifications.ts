import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import { useNotificationStore, type Notification } from '@/store/use-notification-store';
import { useEffect } from 'react';

const KEYS = {
  all: ['notifications'] as const,
};

/** Fetch notifications with polling, syncs to Zustand store */
export function useNotifications() {
  const setNotifications = useNotificationStore((s) => s.setNotifications);

  const query = useQuery({
    queryKey: KEYS.all,
    queryFn: () => api.get<Notification[]>('/notifications'),
    refetchInterval: 15_000,
  });

  useEffect(() => {
    if (query.data) setNotifications(query.data);
  }, [query.data, setNotifications]);

  return query;
}

/** Mark notification as read */
export function useMarkNotificationRead() {
  const qc = useQueryClient();
  const markRead = useNotificationStore((s) => s.markRead);
  return useMutation({
    mutationFn: (id: string) => api.patch(`/notifications/${id}/read`),
    onSuccess: (_, id) => {
      markRead(id);
      qc.invalidateQueries({ queryKey: KEYS.all });
    },
  });
}

/** Mark all as read */
export function useMarkAllRead() {
  const qc = useQueryClient();
  const markAllRead = useNotificationStore((s) => s.markAllRead);
  return useMutation({
    mutationFn: () => api.post('/notifications/read-all'),
    onSuccess: () => {
      markAllRead();
      qc.invalidateQueries({ queryKey: KEYS.all });
    },
  });
}
