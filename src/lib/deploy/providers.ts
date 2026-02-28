interface ProviderCredentials {
  apiKey: string;
}

interface ValidationResult {
  valid: boolean;
  error?: string;
  accountName?: string;
}

export async function validateHetzner(creds: ProviderCredentials): Promise<ValidationResult> {
  try {
    const res = await fetch("https://api.hetzner.cloud/v1/servers?per_page=1", {
      headers: { Authorization: `Bearer ${creds.apiKey}` },
    });
    if (!res.ok) return { valid: false, error: "Invalid Hetzner API key" };
    return { valid: true, accountName: "Hetzner Cloud" };
  } catch (e) {
    return { valid: false, error: `Connection failed: ${(e as Error).message}` };
  }
}

export async function validateDigitalOcean(creds: ProviderCredentials): Promise<ValidationResult> {
  try {
    const res = await fetch("https://api.digitalocean.com/v2/account", {
      headers: { Authorization: `Bearer ${creds.apiKey}` },
    });
    if (!res.ok) return { valid: false, error: "Invalid DigitalOcean API key" };
    const data = await res.json();
    return { valid: true, accountName: data.account?.email };
  } catch (e) {
    return { valid: false, error: `Connection failed: ${(e as Error).message}` };
  }
}

export async function validateVultr(creds: ProviderCredentials): Promise<ValidationResult> {
  try {
    const res = await fetch("https://api.vultr.com/v2/account", {
      headers: { Authorization: `Bearer ${creds.apiKey}` },
    });
    if (!res.ok) return { valid: false, error: "Invalid Vultr API key" };
    const data = await res.json();
    return { valid: true, accountName: data.account?.email };
  } catch (e) {
    return { valid: false, error: `Connection failed: ${(e as Error).message}` };
  }
}

export async function validateProvider(
  provider: "hetzner" | "digitalocean" | "vultr" | "ovh",
  creds: ProviderCredentials
): Promise<ValidationResult> {
  switch (provider) {
    case "hetzner": return validateHetzner(creds);
    case "digitalocean": return validateDigitalOcean(creds);
    case "vultr": return validateVultr(creds);
    case "ovh": return { valid: false, error: "OVH validation not yet implemented" };
    default: return { valid: false, error: `Unknown provider: ${provider}` };
  }
}
