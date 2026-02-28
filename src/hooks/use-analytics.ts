import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api-client';

export interface AnalyticsData {
  totalMessages: number;
  totalUptime: number;
  avgResponseTime: number;
  messagesOverTime: { date: string; count: number }[];
  topSkills: { name: string; uses: number }[];
  channelBreakdown: { channel: string; messages: number }[];
  costOverTime: { date: string; amount: number }[];
}

export type TimeRange = '24h' | '7d' | '30d' | '90d';

const KEYS = {
  server: (serverId: string, range: TimeRange) => ['analytics', serverId, range] as const,
  overview: (range: TimeRange) => ['analytics', 'overview', range] as const,
};

/** Fetch analytics for a specific server */
export function useServerAnalytics(serverId: string, range: TimeRange = '7d') {
  return useQuery({
    queryKey: KEYS.server(serverId, range),
    queryFn: () => api.get<AnalyticsData>(`/servers/${serverId}/analytics`, { params: { range } }),
    enabled: !!serverId,
  });
}

/** Fetch overview analytics across all servers */
export function useOverviewAnalytics(range: TimeRange = '7d') {
  return useQuery({
    queryKey: KEYS.overview(range),
    queryFn: () => api.get<AnalyticsData>('/analytics/overview', { params: { range } }),
  });
}
