import { NextRequest, NextResponse } from "next/server";

// WebSocket SSH terminal relay
// In production, this would use a WebSocket upgrade handler with node-ssh
// Next.js App Router doesn't natively support WebSocket upgrades,
// so this would typically be handled by a separate Express/Fastify server
// or via Next.js middleware + custom server setup.

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  // Return terminal session info / connection instructions
  return NextResponse.json({
    serverId: params.id,
    wsEndpoint: `/ws/terminal/${params.id}`,
    protocol: "wss",
    message: "Connect via WebSocket for interactive SSH terminal. Use xterm.js on the client side.",
    instructions: [
      "1. Client opens WebSocket to wsEndpoint",
      "2. Server authenticates and opens SSH connection",
      "3. Bidirectional data relay: client keystrokes → SSH stdin, SSH stdout → client",
      "4. Terminal resize events forwarded to SSH PTY",
    ],
  });
}

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  // Execute a single command (non-interactive)
  const { command } = await req.json();

  if (!command) {
    return NextResponse.json({ error: "Command is required" }, { status: 400 });
  }

  // TODO: SSH exec command
  // const ssh = new NodeSSH();
  // await ssh.connect({ host, username, privateKey });
  // const result = await ssh.execCommand(command);

  return NextResponse.json({
    serverId: params.id,
    command,
    stdout: `Simulated output for: ${command}`,
    stderr: "",
    exitCode: 0,
  });
}
