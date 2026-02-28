import { create } from 'zustand';

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
  link?: string;
}

interface NotificationState {
  /** All notifications */
  notifications: Notification[];
  /** Count of unread notifications */
  unreadCount: number;
  /** Add a notification */
  add: (n: Omit<Notification, 'id' | 'read' | 'createdAt'>) => void;
  /** Mark a single notification as read */
  markRead: (id: string) => void;
  /** Mark all as read */
  markAllRead: () => void;
  /** Remove a notification */
  remove: (id: string) => void;
  /** Clear all notifications */
  clear: () => void;
  /** Set notifications from API */
  setNotifications: (ns: Notification[]) => void;
}

export const useNotificationStore = create<NotificationState>()((set, get) => ({
  notifications: [],
  unreadCount: 0,
  add: (n) => {
    const notification: Notification = {
      ...n,
      id: crypto.randomUUID(),
      read: false,
      createdAt: new Date().toISOString(),
    };
    set((s) => ({
      notifications: [notification, ...s.notifications],
      unreadCount: s.unreadCount + 1,
    }));
  },
  markRead: (id) =>
    set((s) => {
      const ns = s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n));
      return { notifications: ns, unreadCount: ns.filter((n) => !n.read).length };
    }),
  markAllRead: () =>
    set((s) => ({
      notifications: s.notifications.map((n) => ({ ...n, read: true })),
      unreadCount: 0,
    })),
  remove: (id) =>
    set((s) => {
      const ns = s.notifications.filter((n) => n.id !== id);
      return { notifications: ns, unreadCount: ns.filter((n) => !n.read).length };
    }),
  clear: () => set({ notifications: [], unreadCount: 0 }),
  setNotifications: (ns) => set({ notifications: ns, unreadCount: ns.filter((n) => !n.read).length }),
}));
