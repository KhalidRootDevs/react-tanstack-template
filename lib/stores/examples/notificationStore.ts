import { Store } from '@tanstack/store';

/**
 * Notification store example using TanStack Store
 * Demonstrates managing a list of notifications with add/remove actions
 */

export type NotificationType = 'success' | 'error' | 'warning' | 'info';

export interface Notification {
  id: string;
  message: string;
  type: NotificationType;
  timestamp: number;
  duration?: number; // in milliseconds
}

interface NotificationState {
  notifications: Notification[];
}

// Create notification store
export const notificationStore = new Store<NotificationState>({
  notifications: [],
});

// Utility function to generate unique IDs
const generateId = () => Math.random().toString(36).substr(2, 9);

// Actions
export const notificationActions = {
  // Add a notification
  add: (message: string, type: NotificationType = 'info', duration = 3000) => {
    const notification: Notification = {
      id: generateId(),
      message,
      type,
      timestamp: Date.now(),
      duration,
    };

    notificationStore.setState((state) => ({
      notifications: [...state.notifications, notification],
    }));

    // Auto-remove after duration
    if (duration > 0) {
      setTimeout(() => {
        notificationActions.remove(notification.id);
      }, duration);
    }

    return notification.id;
  },

  // Remove a notification
  remove: (id: string) => {
    notificationStore.setState((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    }));
  },

  // Remove all notifications
  clearAll: () => {
    notificationStore.setState({ notifications: [] });
  },

  // Success notification shortcut
  success: (message: string, duration?: number) => {
    return notificationActions.add(message, 'success', duration);
  },

  // Error notification shortcut
  error: (message: string, duration?: number) => {
    return notificationActions.add(message, 'error', duration);
  },

  // Warning notification shortcut
  warning: (message: string, duration?: number) => {
    return notificationActions.add(message, 'warning', duration);
  },

  // Info notification shortcut
  info: (message: string, duration?: number) => {
    return notificationActions.add(message, 'info', duration);
  },

  // Get current notifications
  getState: () => notificationStore.state,

  // Subscribe to changes
  subscribe: (listener: (state: NotificationState) => void) => {
    return notificationStore.subscribe(
      (state) => state,
      listener
    );
  },
};
