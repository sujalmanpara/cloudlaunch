export type NotificationType =
  | "deployment"
  | "billing"
  | "security"
  | "update"
  | "system"
  | "team"
  | "backup";

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  actionUrl?: string;
  actionLabel?: string;
  metadata?: Record<string, unknown>;
}

export interface NotificationPreferences {
  email: boolean;
  push: boolean;
  inApp: boolean;
  types: Record<NotificationType, boolean>;
}

const NOTIFICATION_ICONS: Record<NotificationType, string> = {
  deployment: "🚀",
  billing: "💳",
  security: "🔒",
  update: "📦",
  system: "⚙️",
  team: "👥",
  backup: "💾",
};

const NOTIFICATION_COLORS: Record<NotificationType, string> = {
  deployment: "text-blue-400",
  billing: "text-amber-400",
  security: "text-red-400",
  update: "text-purple-400",
  system: "text-gray-400",
  team: "text-green-400",
  backup: "text-cyan-400",
};

export function getNotificationIcon(type: NotificationType): string {
  return NOTIFICATION_ICONS[type];
}

export function getNotificationColor(type: NotificationType): string {
  return NOTIFICATION_COLORS[type];
}

export function createNotification(
  params: Omit<Notification, "id" | "createdAt" | "read">
): Notification {
  return {
    ...params,
    id: crypto.randomUUID(),
    read: false,
    createdAt: new Date().toISOString(),
  };
}

export async function sendEmailNotification(
  email: string,
  notification: Notification
): Promise<boolean> {
  // Integration point for email service (SendGrid, Resend, etc.)
  console.log(`[Email] Sending to ${email}: ${notification.title}`);
  return true;
}

export async function sendPushNotification(
  userId: string,
  notification: Notification
): Promise<boolean> {
  // Integration point for web push / mobile push
  console.log(`[Push] Sending to ${userId}: ${notification.title}`);
  return true;
}

export function timeAgo(dateStr: string): string {
  const now = Date.now();
  const date = new Date(dateStr).getTime();
  const diff = now - date;
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString();
}

// Mock data for demo
export function getMockNotifications(): Notification[] {
  const now = Date.now();
  return [
    {
      id: "n1",
      type: "deployment",
      title: "Agent deployed successfully",
      message: 'Your agent "support-bot" is now live on us-east-1.',
      read: false,
      createdAt: new Date(now - 300000).toISOString(),
      actionUrl: "/dashboard/agents/support-bot",
      actionLabel: "View Agent",
    },
    {
      id: "n2",
      type: "security",
      title: "New login from unknown device",
      message: "A login was detected from Chrome on Windows in Mumbai, India.",
      read: false,
      createdAt: new Date(now - 1800000).toISOString(),
      actionUrl: "/dashboard/settings/security",
      actionLabel: "Review",
    },
    {
      id: "n3",
      type: "update",
      title: "OpenClaw v2.4.0 available",
      message:
        "New version includes improved memory management and Telegram voice support.",
      read: false,
      createdAt: new Date(now - 3600000).toISOString(),
      actionUrl: "/dashboard/updates",
      actionLabel: "Update Now",
    },
    {
      id: "n4",
      type: "billing",
      title: "Invoice #1042 paid",
      message: "Your payment of $29.00 for the Pro plan has been processed.",
      read: true,
      createdAt: new Date(now - 86400000).toISOString(),
    },
    {
      id: "n5",
      type: "backup",
      title: "Backup completed",
      message:
        'Automatic backup for "main-agent" completed successfully (2.3 GB).',
      read: true,
      createdAt: new Date(now - 172800000).toISOString(),
      actionUrl: "/dashboard/backups",
      actionLabel: "View Backups",
    },
    {
      id: "n6",
      type: "team",
      title: "New team member joined",
      message: 'Shubham accepted your invite and joined the "DevOps" team.',
      read: true,
      createdAt: new Date(now - 259200000).toISOString(),
    },
    {
      id: "n7",
      type: "system",
      title: "Scheduled maintenance",
      message:
        "Planned maintenance on Feb 28, 2:00-4:00 UTC. Expect brief interruptions.",
      read: true,
      createdAt: new Date(now - 345600000).toISOString(),
    },
  ];
}
