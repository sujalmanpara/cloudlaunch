/**
 * Analytics event tracking for CloudLaunch.
 * Sends events to the analytics endpoint for usage insights.
 */

type EventName =
  | 'deployment_started'
  | 'deployment_completed'
  | 'deployment_failed'
  | 'plan_upgraded'
  | 'plan_downgraded'
  | 'skill_installed'
  | 'skill_uninstalled'
  | 'channel_connected'
  | 'channel_disconnected'
  | 'backup_created'
  | 'backup_restored'
  | 'team_member_invited'
  | 'server_restarted'
  | 'update_applied'
  | 'page_view'
  | 'signup'
  | 'login';

interface EventProperties {
  [key: string]: string | number | boolean | undefined;
}

const ANALYTICS_ENDPOINT = '/api/analytics/events';

/** Track an analytics event */
export async function trackEvent(name: EventName, properties?: EventProperties): Promise<void> {
  try {
    await fetch(ANALYTICS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        event: name,
        properties,
        timestamp: new Date().toISOString(),
        url: typeof window !== 'undefined' ? window.location.pathname : undefined,
      }),
    });
  } catch {
    // Silently fail — analytics should never break the app
  }
}

/** Track a page view */
export function trackPageView(path: string): void {
  trackEvent('page_view', { path });
}

/** Track deployment lifecycle */
export const trackDeployment = {
  started: (serverId: string, plan: string) => trackEvent('deployment_started', { serverId, plan }),
  completed: (serverId: string) => trackEvent('deployment_completed', { serverId }),
  failed: (serverId: string, error: string) => trackEvent('deployment_failed', { serverId, error }),
};

/** Track plan changes */
export const trackPlan = {
  upgraded: (from: string, to: string) => trackEvent('plan_upgraded', { from, to }),
  downgraded: (from: string, to: string) => trackEvent('plan_downgraded', { from, to }),
};

/** Track skill actions */
export const trackSkill = {
  installed: (skillId: string, serverId: string) => trackEvent('skill_installed', { skillId, serverId }),
  uninstalled: (skillId: string, serverId: string) => trackEvent('skill_uninstalled', { skillId, serverId }),
};
