import { useState, useCallback, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

export type NotificationType = 'info' | 'success' | 'warning' | 'error';
export type NotificationPriority = 'low' | 'medium' | 'high' | 'critical';

export interface EnhancedNotification {
  id: string;
  type: NotificationType;
  priority: NotificationPriority;
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  persistent?: boolean;
  actionLabel?: string;
  actionCallback?: () => void;
  category?: string;
  metadata?: Record<string, any>;
}

export interface NotificationFilters {
  type?: NotificationType;
  priority?: NotificationPriority;
  category?: string;
  read?: boolean;
  dateFrom?: Date;
  dateTo?: Date;
}

export const useEnhancedNotifications = () => {
  const [notifications, setNotifications] = useState<EnhancedNotification[]>([]);
  const [filters, setFilters] = useState<NotificationFilters>({});
  const { toast } = useToast();

  const generateId = (): string => {
    return `notification_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  };

  const addNotification = useCallback((
    notification: Omit<EnhancedNotification, 'id' | 'timestamp' | 'read'>
  ): string => {
    const id = generateId();
    const newNotification: EnhancedNotification = {
      ...notification,
      id,
      timestamp: new Date(),
      read: false,
    };

    setNotifications(prev => [newNotification, ...prev]);

    // Show toast for high priority notifications
    if (notification.priority === 'high' || notification.priority === 'critical') {
      toast({
        title: notification.title,
        description: notification.message,
        variant: notification.type === 'error' ? 'destructive' : 'default',
      });
    }

    // Auto-remove non-persistent notifications after 10 seconds for low priority
    if (!notification.persistent && notification.priority === 'low') {
      setTimeout(() => {
        removeNotification(id);
      }, 10000);
    }

    return id;
  }, [toast]);

  const removeNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  const markAsRead = useCallback((id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }, []);

  const clearAll = useCallback(() => {
    setNotifications([]);
  }, []);

  const clearRead = useCallback(() => {
    setNotifications(prev => prev.filter(n => !n.read));
  }, []);

  // Helper methods for common notification types
  const notifySuccess = useCallback((title: string, message: string, options?: Partial<EnhancedNotification>) => {
    return addNotification({
      type: 'success',
      priority: 'medium',
      title,
      message,
      ...options,
    });
  }, [addNotification]);

  const notifyError = useCallback((title: string, message: string, options?: Partial<EnhancedNotification>) => {
    return addNotification({
      type: 'error',
      priority: 'high',
      title,
      message,
      persistent: true,
      ...options,
    });
  }, [addNotification]);

  const notifyWarning = useCallback((title: string, message: string, options?: Partial<EnhancedNotification>) => {
    return addNotification({
      type: 'warning',
      priority: 'medium',
      title,
      message,
      ...options,
    });
  }, [addNotification]);

  const notifyInfo = useCallback((title: string, message: string, options?: Partial<EnhancedNotification>) => {
    return addNotification({
      type: 'info',
      priority: 'low',
      title,
      message,
      ...options,
    });
  }, [addNotification]);

  // Filtered notifications
  const filteredNotifications = notifications.filter(notification => {
    if (filters.type && notification.type !== filters.type) return false;
    if (filters.priority && notification.priority !== filters.priority) return false;
    if (filters.category && notification.category !== filters.category) return false;
    if (filters.read !== undefined && notification.read !== filters.read) return false;
    if (filters.dateFrom && notification.timestamp < filters.dateFrom) return false;
    if (filters.dateTo && notification.timestamp > filters.dateTo) return false;
    return true;
  });

  // Statistics
  const stats = {
    total: notifications.length,
    unread: notifications.filter(n => !n.read).length,
    byType: {
      info: notifications.filter(n => n.type === 'info').length,
      success: notifications.filter(n => n.type === 'success').length,
      warning: notifications.filter(n => n.type === 'warning').length,
      error: notifications.filter(n => n.type === 'error').length,
    },
    byPriority: {
      low: notifications.filter(n => n.priority === 'low').length,
      medium: notifications.filter(n => n.priority === 'medium').length,
      high: notifications.filter(n => n.priority === 'high').length,
      critical: notifications.filter(n => n.priority === 'critical').length,
    },
  };

  // Auto-cleanup old notifications (keep last 100)
  useEffect(() => {
    if (notifications.length > 100) {
      setNotifications(prev => prev.slice(0, 100));
    }
  }, [notifications.length]);

  return {
    notifications: filteredNotifications,
    allNotifications: notifications,
    filters,
    stats,
    addNotification,
    removeNotification,
    markAsRead,
    markAllAsRead,
    clearAll,
    clearRead,
    setFilters,
    // Helper methods
    notifySuccess,
    notifyError,
    notifyWarning,
    notifyInfo,
  };
};
