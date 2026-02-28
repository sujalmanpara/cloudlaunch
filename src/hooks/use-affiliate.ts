import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api-client';

export interface AffiliateStats {
  referralCode: string;
  referralUrl: string;
  totalReferrals: number;
  activeReferrals: number;
  totalEarnings: number;
  pendingPayout: number;
  commissionRate: number;
  referrals: {
    id: string;
    email: string;
    plan: string;
    signedUpAt: string;
    status: 'active' | 'churned';
    totalCommission: number;
  }[];
  payouts: {
    id: string;
    amount: number;
    status: 'pending' | 'paid' | 'failed';
    paidAt?: string;
  }[];
}

const KEYS = { stats: ['affiliate'] as const };

/** Fetch affiliate dashboard stats */
export function useAffiliateStats() {
  return useQuery({
    queryKey: KEYS.stats,
    queryFn: () => api.get<AffiliateStats>('/affiliate/stats'),
  });
}
