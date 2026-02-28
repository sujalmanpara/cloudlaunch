/**
 * Hetzner Cloud API Client
 * Docs: https://docs.hetzner.cloud/
 */

const HETZNER_API = "https://api.hetzner.cloud/v1";

interface HetznerConfig {
  apiKey: string;
}

interface CreateServerOptions {
  name: string;
  serverType: string; // cx11, cx21, cx31, etc.
  location: string;   // fsn1, nbg1, hel1, ash
  image: string;      // ubuntu-22.04, debian-12
  sshKeys?: string[];
  userData?: string;
}

interface HetznerServer {
  id: number;
  name: string;
  status: string;
  public_net: {
    ipv4: { ip: string };
    ipv6: { ip: string };
  };
  server_type: { name: string; cores: number; memory: number; disk: number };
  datacenter: { name: string; location: { name: string; city: string; country: string } };
  image: { name: string; os_flavor: string };
  created: string;
}

async function hetznerFetch(path: string, apiKey: string, options?: RequestInit) {
  const res = await fetch(`${HETZNER_API}${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(`Hetzner API error ${res.status}: ${err?.error?.message || res.statusText}`);
  }

  return res.json();
}

export async function listServers({ apiKey }: HetznerConfig): Promise<HetznerServer[]> {
  const data = await hetznerFetch("/servers", apiKey);
  return data.servers;
}

export async function createServer({ apiKey }: HetznerConfig, options: CreateServerOptions) {
  const data = await hetznerFetch("/servers", apiKey, {
    method: "POST",
    body: JSON.stringify({
      name: options.name,
      server_type: options.serverType,
      location: options.location,
      image: options.image,
      ssh_keys: options.sshKeys,
      user_data: options.userData,
      start_after_create: true,
    }),
  });

  return {
    server: data.server as HetznerServer,
    rootPassword: data.root_password as string | null,
  };
}

export async function getServer({ apiKey }: HetznerConfig, serverId: number): Promise<HetznerServer> {
  const data = await hetznerFetch(`/servers/${serverId}`, apiKey);
  return data.server;
}

export async function deleteServer({ apiKey }: HetznerConfig, serverId: number) {
  await hetznerFetch(`/servers/${serverId}`, apiKey, { method: "DELETE" });
  return { success: true };
}

export async function rebootServer({ apiKey }: HetznerConfig, serverId: number) {
  await hetznerFetch(`/servers/${serverId}/actions/reboot`, apiKey, { method: "POST" });
  return { success: true };
}

export async function shutdownServer({ apiKey }: HetznerConfig, serverId: number) {
  await hetznerFetch(`/servers/${serverId}/actions/shutdown`, apiKey, { method: "POST" });
  return { success: true };
}

export async function rebuildServer({ apiKey }: HetznerConfig, serverId: number, image: string) {
  const data = await hetznerFetch(`/servers/${serverId}/actions/rebuild`, apiKey, {
    method: "POST",
    body: JSON.stringify({ image }),
  });
  return { rootPassword: data.root_password };
}

export async function listServerTypes({ apiKey }: HetznerConfig) {
  const data = await hetznerFetch("/server_types", apiKey);
  return data.server_types;
}

export async function listLocations({ apiKey }: HetznerConfig) {
  const data = await hetznerFetch("/locations", apiKey);
  return data.locations;
}
