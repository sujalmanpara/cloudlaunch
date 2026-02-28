/**
 * DigitalOcean API Client
 * Docs: https://docs.digitalocean.com/reference/api/
 */

const DO_API = "https://api.digitalocean.com/v2";

interface DOConfig {
  apiKey: string;
}

interface CreateDropletOptions {
  name: string;
  size: string;       // s-1vcpu-1gb, s-2vcpu-2gb, etc.
  region: string;     // nyc1, sfo3, ams3, sgp1
  image: string;      // ubuntu-22-04-x64
  sshKeys?: number[];
  userData?: string;
  tags?: string[];
}

interface DODroplet {
  id: number;
  name: string;
  status: string;
  networks: {
    v4: { ip_address: string; type: string }[];
    v6: { ip_address: string; type: string }[];
  };
  size: { slug: string; vcpus: number; memory: number; disk: number; price_monthly: number };
  region: { slug: string; name: string };
  image: { name: string; distribution: string };
  created_at: string;
}

async function doFetch(path: string, apiKey: string, options?: RequestInit) {
  const res = await fetch(`${DO_API}${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(`DO API error ${res.status}: ${err?.message || res.statusText}`);
  }

  return res.json();
}

export async function listDroplets({ apiKey }: DOConfig): Promise<DODroplet[]> {
  const data = await doFetch("/droplets", apiKey);
  return data.droplets;
}

export async function createDroplet({ apiKey }: DOConfig, options: CreateDropletOptions) {
  const data = await doFetch("/droplets", apiKey, {
    method: "POST",
    body: JSON.stringify({
      name: options.name,
      size: options.size,
      region: options.region,
      image: options.image,
      ssh_keys: options.sshKeys,
      user_data: options.userData,
      tags: options.tags || ["cloudlaunch"],
    }),
  });
  return data.droplet as DODroplet;
}

export async function getDroplet({ apiKey }: DOConfig, dropletId: number): Promise<DODroplet> {
  const data = await doFetch(`/droplets/${dropletId}`, apiKey);
  return data.droplet;
}

export async function deleteDroplet({ apiKey }: DOConfig, dropletId: number) {
  await doFetch(`/droplets/${dropletId}`, apiKey, { method: "DELETE" });
  return { success: true };
}

export async function rebootDroplet({ apiKey }: DOConfig, dropletId: number) {
  await doFetch(`/droplets/${dropletId}/actions`, apiKey, {
    method: "POST",
    body: JSON.stringify({ type: "reboot" }),
  });
  return { success: true };
}

export async function shutdownDroplet({ apiKey }: DOConfig, dropletId: number) {
  await doFetch(`/droplets/${dropletId}/actions`, apiKey, {
    method: "POST",
    body: JSON.stringify({ type: "shutdown" }),
  });
  return { success: true };
}

export async function rebuildDroplet({ apiKey }: DOConfig, dropletId: number, image: string) {
  await doFetch(`/droplets/${dropletId}/actions`, apiKey, {
    method: "POST",
    body: JSON.stringify({ type: "rebuild", image }),
  });
  return { success: true };
}
