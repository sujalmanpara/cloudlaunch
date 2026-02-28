/**
 * Vultr API Client
 * Docs: https://www.vultr.com/api/
 */

const VULTR_API = "https://api.vultr.com/v2";

interface VultrConfig {
  apiKey: string;
}

interface CreateInstanceOptions {
  label: string;
  plan: string;       // vc2-1c-1gb, vc2-1c-2gb, etc.
  region: string;     // ewr, ord, dfw, lax, atl, mia, sjc, sea
  osId: number;       // 1743 = Ubuntu 22.04
  sshKeyIds?: string[];
  userData?: string;
  tag?: string;
}

interface VultrInstance {
  id: string;
  label: string;
  status: string;
  power_status: string;
  main_ip: string;
  v6_main_ip: string;
  plan: string;
  vcpu_count: number;
  ram: number;
  disk: number;
  region: string;
  os: string;
  date_created: string;
}

async function vultrFetch(path: string, apiKey: string, options?: RequestInit) {
  const res = await fetch(`${VULTR_API}${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(`Vultr API error ${res.status}: ${err?.error || res.statusText}`);
  }

  return res.json();
}

export async function listInstances({ apiKey }: VultrConfig): Promise<VultrInstance[]> {
  const data = await vultrFetch("/instances", apiKey);
  return data.instances;
}

export async function createInstance({ apiKey }: VultrConfig, options: CreateInstanceOptions) {
  const data = await vultrFetch("/instances", apiKey, {
    method: "POST",
    body: JSON.stringify({
      label: options.label,
      plan: options.plan,
      region: options.region,
      os_id: options.osId,
      sshkey_id: options.sshKeyIds,
      user_data: options.userData ? btoa(options.userData) : undefined,
      tag: options.tag || "cloudlaunch",
    }),
  });
  return data.instance as VultrInstance;
}

export async function getInstance({ apiKey }: VultrConfig, instanceId: string): Promise<VultrInstance> {
  const data = await vultrFetch(`/instances/${instanceId}`, apiKey);
  return data.instance;
}

export async function deleteInstance({ apiKey }: VultrConfig, instanceId: string) {
  await vultrFetch(`/instances/${instanceId}`, apiKey, { method: "DELETE" });
  return { success: true };
}

export async function rebootInstance({ apiKey }: VultrConfig, instanceId: string) {
  await vultrFetch(`/instances/${instanceId}/reboot`, apiKey, { method: "POST" });
  return { success: true };
}

export async function haltInstance({ apiKey }: VultrConfig, instanceId: string) {
  await vultrFetch(`/instances/${instanceId}/halt`, apiKey, { method: "POST" });
  return { success: true };
}

export async function reinstallInstance({ apiKey }: VultrConfig, instanceId: string) {
  await vultrFetch(`/instances/${instanceId}/reinstall`, apiKey, { method: "POST" });
  return { success: true };
}
