import { useQuery, useMutation } from "@tanstack/react-query";

export interface Subscription {
  id: string;
  plan: "free" | "starter" | "pro" | "team";
  status: "active" | "canceled" | "past_due" | "trialing";
  currentPeriodEnd: string;
  cancelAtPeriodEnd: boolean;
}

export interface Invoice {
  id: string;
  amount: number;
  currency: string;
  status: "paid" | "open" | "void";
  date: string;
  pdfUrl?: string;
}

export interface UsageData {
  agents: { used: number; limit: number };
  apiCalls: { used: number; limit: number };
  storage: { used: number; limit: number };
}

async function fetchApi<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`/api${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export function useSubscription() {
  return useQuery<Subscription>({
    queryKey: ["subscription"],
    queryFn: () => fetchApi("/billing/subscription"),
  });
}

export function useInvoices() {
  return useQuery<Invoice[]>({
    queryKey: ["invoices"],
    queryFn: () => fetchApi("/billing/invoices"),
  });
}

export function useUsage() {
  return useQuery<UsageData>({
    queryKey: ["usage"],
    queryFn: () => fetchApi("/billing/usage"),
    refetchInterval: 60000,
  });
}

export function useCreateCheckout() {
  return useMutation({
    mutationFn: (plan: string) =>
      fetchApi<{ url: string }>("/billing/checkout", {
        method: "POST",
        body: JSON.stringify({ plan }),
      }),
    onSuccess: (data) => {
      window.location.href = data.url;
    },
  });
}

export function useManageBilling() {
  return useMutation({
    mutationFn: () =>
      fetchApi<{ url: string }>("/billing/portal", { method: "POST" }),
    onSuccess: (data) => {
      window.location.href = data.url;
    },
  });
}
