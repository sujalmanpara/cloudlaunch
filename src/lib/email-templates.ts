/**
 * Transactional email templates for CloudLaunch.
 * Each function returns { subject, html, text } for sending via any email provider.
 */

interface EmailTemplate {
  subject: string;
  html: string;
  text: string;
}

const BRAND = 'CloudLaunch';
const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://cloudlaunch.app';

function wrap(content: string): string {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:600px;margin:0 auto;padding:24px;color:#1a1a2e;background:#f8f9fa"><div style="background:#fff;border-radius:12px;padding:32px;border:1px solid #e2e8f0">${content}</div><p style="text-align:center;color:#94a3b8;font-size:12px;margin-top:24px">&copy; ${new Date().getFullYear()} ${BRAND}. All rights reserved.</p></body></html>`;
}

function btn(text: string, url: string): string {
  return `<a href="${url}" style="display:inline-block;background:#6366f1;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:600;margin:16px 0">${text}</a>`;
}

/** Welcome email after signup */
export function welcomeEmail(name: string): EmailTemplate {
  return {
    subject: `Welcome to ${BRAND}! 🚀`,
    html: wrap(`<h1 style="color:#6366f1">Welcome, ${name}!</h1><p>You're all set to deploy your first AI agent to the cloud.</p><p>Here's how to get started:</p><ol><li>Choose a plan that fits your needs</li><li>Deploy your OpenClaw agent in one click</li><li>Connect your channels (Telegram, Discord, etc.)</li></ol>${btn('Deploy Your First Agent', `${BASE_URL}/deploy`)}<p>Need help? Check our <a href="${BASE_URL}/docs">docs</a> or reply to this email.</p>`),
    text: `Welcome to ${BRAND}, ${name}!\n\nYou're all set to deploy your first AI agent.\n\nGet started: ${BASE_URL}/deploy\nDocs: ${BASE_URL}/docs`,
  };
}

/** Deployment successful */
export function deploymentSuccessEmail(serverName: string, ip: string): EmailTemplate {
  return {
    subject: `✅ ${serverName} deployed successfully`,
    html: wrap(`<h1 style="color:#10b981">Deployment Complete!</h1><p>Your server <strong>${serverName}</strong> is now live.</p><table style="width:100%;border-collapse:collapse;margin:16px 0"><tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;color:#64748b">Server</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;font-weight:600">${serverName}</td></tr><tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;color:#64748b">IP Address</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;font-family:monospace">${ip}</td></tr></table>${btn('View Dashboard', `${BASE_URL}/servers`)}`),
    text: `Deployment Complete!\n\nServer: ${serverName}\nIP: ${ip}\n\nDashboard: ${BASE_URL}/servers`,
  };
}

/** Deployment failed */
export function deploymentFailedEmail(serverName: string, error: string): EmailTemplate {
  return {
    subject: `❌ ${serverName} deployment failed`,
    html: wrap(`<h1 style="color:#ef4444">Deployment Failed</h1><p>We couldn't deploy <strong>${serverName}</strong>.</p><div style="background:#fef2f2;border:1px solid #fecaca;border-radius:8px;padding:16px;margin:16px 0"><code style="color:#dc2626">${error}</code></div><p>This is usually temporary. You can retry from the dashboard.</p>${btn('Retry Deployment', `${BASE_URL}/deploy`)}`),
    text: `Deployment Failed\n\nServer: ${serverName}\nError: ${error}\n\nRetry: ${BASE_URL}/deploy`,
  };
}

/** Invoice / payment receipt */
export function invoiceEmail(amount: string, plan: string, date: string, invoiceUrl: string): EmailTemplate {
  return {
    subject: `Invoice: ${amount} for ${BRAND} ${plan}`,
    html: wrap(`<h1>Payment Receipt</h1><table style="width:100%;border-collapse:collapse;margin:16px 0"><tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;color:#64748b">Plan</td><td style="padding:8px;border-bottom:1px solid #e2e8f0">${plan}</td></tr><tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;color:#64748b">Amount</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;font-weight:600">${amount}</td></tr><tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;color:#64748b">Date</td><td style="padding:8px;border-bottom:1px solid #e2e8f0">${date}</td></tr></table>${btn('View Invoice', invoiceUrl)}`),
    text: `Payment Receipt\n\nPlan: ${plan}\nAmount: ${amount}\nDate: ${date}\n\nInvoice: ${invoiceUrl}`,
  };
}

/** Password reset */
export function passwordResetEmail(resetUrl: string): EmailTemplate {
  return {
    subject: `Reset your ${BRAND} password`,
    html: wrap(`<h1>Password Reset</h1><p>We received a request to reset your password. Click below to choose a new one:</p>${btn('Reset Password', resetUrl)}<p style="color:#94a3b8;font-size:13px">This link expires in 1 hour. If you didn't request this, ignore this email.</p>`),
    text: `Password Reset\n\nReset your password: ${resetUrl}\n\nThis link expires in 1 hour.`,
  };
}

/** Team invite */
export function teamInviteEmail(inviterName: string, role: string, inviteUrl: string): EmailTemplate {
  return {
    subject: `${inviterName} invited you to ${BRAND}`,
    html: wrap(`<h1>You're Invited!</h1><p><strong>${inviterName}</strong> invited you to join their team on ${BRAND} as <strong>${role}</strong>.</p>${btn('Accept Invite', inviteUrl)}<p style="color:#94a3b8;font-size:13px">This invite expires in 7 days.</p>`),
    text: `${inviterName} invited you to ${BRAND} as ${role}.\n\nAccept: ${inviteUrl}`,
  };
}

/** Agent down alert */
export function agentDownAlertEmail(serverName: string, downSince: string): EmailTemplate {
  return {
    subject: `⚠️ ${serverName} is down`,
    html: wrap(`<h1 style="color:#f59e0b">Agent Offline</h1><p>Your server <strong>${serverName}</strong> has been unreachable since <strong>${downSince}</strong>.</p><p>We'll keep monitoring and notify you when it's back online.</p>${btn('View Server Status', `${BASE_URL}/servers`)}`),
    text: `Agent Offline\n\nServer: ${serverName}\nDown since: ${downSince}\n\nStatus: ${BASE_URL}/servers`,
  };
}
