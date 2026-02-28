import { Client } from "ssh2";

interface SSHConfig {
  host: string;
  port: number;
  username: string;
  privateKey?: string;
  password?: string;
}

interface DeployOptions {
  agentId: string;
  version: string;
  envVars: Record<string, string>;
  containerName: string;
}

function execCommand(conn: Client, cmd: string): Promise<{ stdout: string; stderr: string; code: number }> {
  return new Promise((resolve, reject) => {
    conn.exec(cmd, (err, stream) => {
      if (err) return reject(err);
      let stdout = "";
      let stderr = "";
      stream.on("close", (code: number) => resolve({ stdout, stderr, code }));
      stream.on("data", (data: Buffer) => { stdout += data.toString(); });
      stream.stderr.on("data", (data: Buffer) => { stderr += data.toString(); });
    });
  });
}

export async function connectSSH(config: SSHConfig): Promise<Client> {
  return new Promise((resolve, reject) => {
    const conn = new Client();
    conn.on("ready", () => resolve(conn));
    conn.on("error", reject);
    conn.connect({
      host: config.host,
      port: config.port,
      username: config.username,
      privateKey: config.privateKey,
      password: config.password,
    });
  });
}

export async function installDocker(conn: Client): Promise<void> {
  const { code } = await execCommand(conn, "docker --version");
  if (code !== 0) {
    const { code: installCode, stderr } = await execCommand(
      conn,
      "curl -fsSL https://get.docker.com | sh"
    );
    if (installCode !== 0) throw new Error(`Docker install failed: ${stderr}`);
  }
}

export async function deployAgent(conn: Client, opts: DeployOptions): Promise<string> {
  // Stop existing container if running
  await execCommand(conn, `docker stop ${opts.containerName} 2>/dev/null; docker rm ${opts.containerName} 2>/dev/null`);

  // Pull latest image
  const image = `openclaw/openclaw:${opts.version}`;
  const { code: pullCode, stderr: pullErr } = await execCommand(conn, `docker pull ${image}`);
  if (pullCode !== 0) throw new Error(`Image pull failed: ${pullErr}`);

  // Build env flags
  const envFlags = Object.entries(opts.envVars)
    .map(([k, v]) => `-e ${k}="${v}"`)
    .join(" ");

  // Run container
  const runCmd = `docker run -d --name ${opts.containerName} --restart unless-stopped ${envFlags} ${image}`;
  const { code: runCode, stdout, stderr: runErr } = await execCommand(conn, runCmd);
  if (runCode !== 0) throw new Error(`Container start failed: ${runErr}`);

  return stdout.trim(); // container ID
}

export async function checkHealth(conn: Client, containerName: string): Promise<boolean> {
  const { stdout } = await execCommand(
    conn,
    `docker inspect --format='{{.State.Running}}' ${containerName} 2>/dev/null`
  );
  return stdout.trim() === "true";
}

export async function getContainerLogs(
  conn: Client,
  containerName: string,
  tail: number = 100
): Promise<string> {
  const { stdout } = await execCommand(conn, `docker logs --tail ${tail} ${containerName} 2>&1`);
  return stdout;
}

export async function restartContainer(conn: Client, containerName: string): Promise<void> {
  const { code, stderr } = await execCommand(conn, `docker restart ${containerName}`);
  if (code !== 0) throw new Error(`Restart failed: ${stderr}`);
}

export async function stopAndRemove(conn: Client, containerName: string): Promise<void> {
  await execCommand(conn, `docker stop ${containerName} && docker rm ${containerName}`);
}

export async function getContainerStats(conn: Client, containerName: string) {
  const { stdout } = await execCommand(
    conn,
    `docker stats --no-stream --format '{"cpu":"{{.CPUPerc}}","memory":"{{.MemUsage}}","memPerc":"{{.MemPerc}}"}' ${containerName} 2>/dev/null`
  );
  try {
    return JSON.parse(stdout.trim());
  } catch {
    return null;
  }
}
