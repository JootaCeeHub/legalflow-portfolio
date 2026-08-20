
import React, { useState, useEffect } from 'react';
import {
  Bell,
  CheckCheck,
  Trash2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAppContext } from '@/contexts/AppContext';
import NotificationFilters from './NotificationFilters';
import NotificationList from './NotificationList';
import NotificationSettings from './NotificationSettings';

interface NotificationCenterProps {
  className?: string;
}

const SmartNotificationCenter: React.FC<NotificationCenterProps> = ({ className }) => {
  const { state, dispatch } = useAppContext();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'timestamp' | 'priority' | 'type'>('timestamp');
  const [showOnlyUnread, setShowOnlyUnread] = useState(false);
  const [notificationSettings, setNotificationSettings] = useState({
    soundEnabled: true,
    browserNotifications: true,
    emailNotifications: true,
    pushNotifications: false,
    autoMarkRead: false,
    groupSimilar: true
  });

  const filteredNotifications = React.useMemo(() => {
    let filtered = state.notifications;

    // Filtro por búsqueda
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(notification =>
        notification.title.toLowerCase().includes(query) ||
        notification.message.toLowerCase().includes(query)
      );
    }

    // Filtro por tipo
    if (filterType !== 'all') {
      filtered = filtered.filter(notification => notification.type === filterType);
    }

    // Filtro por categoría
    if (filterCategory !== 'all') {
      filtered = filtered.filter(notification => notification.category === filterCategory);
    }

    // Filtro por leídas/no leídas
    if (showOnlyUnread) {
      filtered = filtered.filter(notification => !notification.read);
    }

    // Ordenar
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        case 'type':
          return a.type.localeCompare(b.type);
        case 'timestamp':
        default:
          return b.timestamp.getTime() - a.timestamp.getTime();
      }
    });

    return filtered;
  }, [state.notifications, searchQuery, filterType, filterCategory, showOnlyUnread, sortBy]);

  const unreadCount = state.notifications.filter(n => !n.read).length;
  const priorityCount = state.notifications.filter(n => n.priority === 'high' && !n.read).length;

  const markAsRead = (notificationId: string) => {
    dispatch({ type: 'MARK_NOTIFICATION_READ', payload: notificationId });
  };

  const markAllAsRead = () => {
    filteredNotifications.forEach(notification => {
      if (!notification.read) {
        dispatch({ type: 'MARK_NOTIFICATION_READ', payload: notification.id });
      }
    });
  };

  const deleteNotification = (notificationId: string) => {
    dispatch({ type: 'REMOVE_NOTIFICATION', payload: notificationId });
  };

  const clearAllNotifications = () => {
    dispatch({ type: 'CLEAR_ALL_NOTIFICATIONS' });
  };

  // Simular notificaciones para demo
  useEffect(() => {
    const addDemoNotifications = () => {
      const demoNotifications = [
        {
          type: 'info' as const,
          title: 'Nuevo documento subido',
          message: 'Se ha subido exitosamente el contrato de servicios profesionales',
          priority: 'medium' as const,
          category: 'document' as const
        },
        {
          type: 'success' as const,
          title: 'Pago procesado',
          message: 'El pago de €299.99 ha sido procesado correctamente',
          priority: 'high' as const,
          category: 'payment' as const
        },
        {
          type: 'warning' as const,
          title: 'Trámite próximo a vencer',
          message: 'El trámite de registro de marca vence en 3 días',
          priority: 'high' as const,
          category: 'tramite' as const
        }
      ];

      demoNotifications.forEach(notification => {
        dispatch({ type: 'ADD_NOTIFICATION', payload: notification });
      });
    };

    // Solo agregar si no hay notificaciones
    if (state.notifications.length === 0) {
      setTimeout(addDemoNotifications, 1000);
    }
  }, [dispatch, state.notifications.length]);

  return (
    <div className={`max-w-4xl mx-auto ${className}`}>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Centro de Notificaciones
              {unreadCount > 0 && (
                <Badge variant="destructive" className="ml-2">
                  {unreadCount}
                </Badge>
              )}
            </CardTitle>
            
            <div className="flex items-center gap-2">
              {unreadCount > 0 && (
                <Button variant="outline" size="sm" onClick={markAllAsRead}>
                  <CheckCheck className="w-4 h-4 mr-2" />
                  Marcar todas como leídas
                </Button>
              )}
              <Button variant="outline" size="sm" onClick={clearAllNotifications}>
                <Trash2 className="w-4 h-4 mr-2" />
                Limpiar todas
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <Tabs defaultValue="notifications" className="space-y-4">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="notifications">
                Notificaciones
                {unreadCount > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {unreadCount}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="settings">Configuración</TabsTrigger>
            </TabsList>

            <TabsContent value="notifications" className="space-y-4">
              <NotificationFilters
                searchQuery={searchQuery}
                filterType={filterType}
                filterCategory={filterCategory}
                sortBy={sortBy}
                showOnlyUnread={showOnlyUnread}
                onSearchChange={setSearchQuery}
                onFilterTypeChange={setFilterType}
                onFilterCategoryChange={setFilterCategory}
                onSortByChange={setSortBy}
                onShowOnlyUnreadChange={setShowOnlyUnread}
              />

              <NotificationList
                notifications={filteredNotifications}
                priorityCount={priorityCount}
                searchQuery={searchQuery}
                filterType={filterType}
                filterCategory={filterCategory}
                showOnlyUnread={showOnlyUnread}
                onMarkAsRead={markAsRead}
                onDelete={deleteNotification}
              />
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <NotificationSettings
                settings={notificationSettings}
                onSettingsChange={setNotificationSettings}
              />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default SmartNotificationCenter;
