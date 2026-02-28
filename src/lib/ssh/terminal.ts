/**
 * SSH Terminal WebSocket Handler
 *
 * Bridges WebSocket connections from xterm.js to SSH sessions via node-ssh.
 * In production, this runs on a custom server (Express/Fastify) alongside Next.js,
 * since Next.js App Router doesn't natively support WebSocket upgrades.
 *
 * Architecture:
 * Browser (xterm.js) <--WebSocket--> This Handler <--SSH--> Remote Server
 */

// import { NodeSSH } from 'node-ssh';
// import { WebSocketServer, WebSocket } from 'ws';
// import { IncomingMessage } from 'http';

export interface SSHConnectionConfig {
  host: string;
  port: number;
  username: string;
  authType: "key" | "password";
  password?: string;
  privateKey?: string;
}

export interface TerminalSession {
  id: string;
  serverId: string;
  config: SSHConnectionConfig;
  connected: boolean;
  createdAt: Date;
}

// Session store
const sessions = new Map<string, TerminalSession>();

/**
 * Create a new terminal session
 */
export function createSession(serverId: string, config: SSHConnectionConfig): TerminalSession {
  const session: TerminalSession = {
    id: `term-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    serverId,
    config,
    connected: false,
    createdAt: new Date(),
  };
  sessions.set(session.id, session);
  return session;
}

/**
 * Get an active session
 */
export function getSession(sessionId: string): TerminalSession | undefined {
  return sessions.get(sessionId);
}

/**
 * Destroy a terminal session
 */
export function destroySession(sessionId: string): boolean {
  return sessions.delete(sessionId);
}

/**
 * Production WebSocket handler (pseudo-code)
 *
 * Usage with Express:
 * ```ts
 * import express from 'express';
 * import { createServer } from 'http';
 * import { handleTerminalUpgrade } from './terminal';
 *
 * const app = express();
 * const server = createServer(app);
 *
 * server.on('upgrade', (req, socket, head) => {
 *   if (req.url?.startsWith('/ws/terminal/')) {
 *     handleTerminalUpgrade(req, socket, head);
 *   }
 * });
 * ```
 */

/*
export function handleTerminalUpgrade(req: IncomingMessage, socket: any, head: Buffer) {
  const wss = new WebSocketServer({ noServer: true });

  wss.handleUpgrade(req, socket, head, async (ws: WebSocket) => {
    const serverId = req.url?.split('/').pop();
    if (!serverId) {
      ws.close(1008, 'Missing server ID');
      return;
    }

    // Look up server SSH credentials from database
    // const server = await prisma.server.findUnique({ where: { id: serverId } });

    const ssh = new NodeSSH();
    try {
      await ssh.connect({
        host: server.ip,
        port: 22,
        username: server.sshUsername,
        privateKey: server.sshPrivateKey,
      });

      // Request a PTY shell
      const shell = await ssh.requestShell({
        term: 'xterm-256color',
        cols: 80,
        rows: 24,
      });

      // Relay: SSH stdout → WebSocket
      shell.on('data', (data: Buffer) => {
        if (ws.readyState === ws.OPEN) {
          ws.send(data.toString('utf-8'));
        }
      });

      // Relay: WebSocket → SSH stdin
      ws.on('message', (data: Buffer) => {
        const msg = data.toString();
        try {
          const parsed = JSON.parse(msg);
          if (parsed.type === 'resize' && parsed.cols && parsed.rows) {
            shell.setWindow(parsed.rows, parsed.cols, 0, 0);
            return;
          }
        } catch {}
        shell.write(msg);
      });

      // Cleanup
      ws.on('close', () => {
        shell.close();
        ssh.dispose();
      });

      shell.on('close', () => {
        ws.close(1000, 'SSH session closed');
        ssh.dispose();
      });

    } catch (err) {
      ws.send(JSON.stringify({ error: `SSH connection failed: ${err}` }));
      ws.close(1011, 'SSH connection failed');
    }
  });
}
*/

export default { createSession, getSession, destroySession };
