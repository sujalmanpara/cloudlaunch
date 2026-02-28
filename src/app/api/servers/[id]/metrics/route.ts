import { NextRequest, NextResponse } from "next/server";

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params;

  // In production: SSH into server and run:
  // CPU: top -bn1 | grep "Cpu(s)" | awk '{print $2}'
  // RAM: free -m | awk 'NR==2{printf "%.1f %.1f", $3/1024, $2/1024}'
  // Disk: df -h / | awk 'NR==2{print $3, $2}'
  //
  // Using node-ssh:
  // const ssh = new NodeSSH();
  // await ssh.connect({ host, username, privateKey });
  // const cpuResult = await ssh.execCommand('...');

  const metrics = {
    serverId: id,
    timestamp: new Date().toISOString(),
    cpu: {
      usage: Math.floor(Math.random() * 40 + 20),
      cores: 2,
    },
    ram: {
      used: +(Math.random() * 1.5 + 1.5).toFixed(1),
      total: 4,
      unit: "GB",
    },
    disk: {
      used: 28,
      total: 40,
      unit: "GB",
    },
    network: {
      rxBytes: Math.floor(Math.random() * 1000000),
      txBytes: Math.floor(Math.random() * 500000),
    },
    load: [0.45, 0.38, 0.42],
    uptime: "14 days, 6:23:45",
  };

  return NextResponse.json(metrics);
}
