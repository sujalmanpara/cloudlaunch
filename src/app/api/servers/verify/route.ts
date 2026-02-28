import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { ip, username, authType, password, sshKey, port = 22 } = await req.json();

  if (!ip || !username) {
    return NextResponse.json({ error: "IP and username are required" }, { status: 400 });
  }

  // In production:
  // const ssh = new NodeSSH();
  // try {
  //   await ssh.connect({
  //     host: ip,
  //     port,
  //     username,
  //     ...(authType === 'password' ? { password } : { privateKey: sshKey }),
  //     readyTimeout: 10000,
  //   });
  //
  //   const osInfo = await ssh.execCommand('cat /etc/os-release | grep PRETTY_NAME');
  //   const arch = await ssh.execCommand('uname -m');
  //   const disk = await ssh.execCommand("df -h / | awk 'NR==2{print $4}'");
  //   const docker = await ssh.execCommand('docker --version 2>/dev/null');
  //   const node = await ssh.execCommand('node --version 2>/dev/null');
  //
  //   ssh.dispose();
  //   return NextResponse.json({ success: true, os, arch, disk, docker, node });
  // } catch (err) {
  //   return NextResponse.json({ success: false, error: err.message }, { status: 422 });
  // }

  // Simulated response
  return NextResponse.json({
    success: true,
    details: {
      sshPort: port,
      authMethod: authType || "key",
      os: "Ubuntu 22.04 LTS",
      arch: "x86_64",
      availableDisk: "37.2 GB",
      dockerInstalled: false,
      nodeInstalled: false,
    },
  });
}
