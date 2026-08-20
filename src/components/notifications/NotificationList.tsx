
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BellOff, AlertTriangle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Notification } from '@/contexts/AppContext';
import NotificationItem from './NotificationItem';

interface NotificationListProps {
  notifications: Notification[];
  priorityCount: number;
  searchQuery: string;
  filterType: string;
  filterCategory: string;
  showOnlyUnread: boolean;
  onMarkAsRead: (id: string) => void;
  onDelete: (id: string) => void;
}

const NotificationList: React.FC<NotificationListProps> = ({
  notifications,
  priorityCount,
  searchQuery,
  filterType,
  filterCategory,
  showOnlyUnread,
  onMarkAsRead,
  onDelete
}) => {
  return (
    <>
      {/* Resumen */}
      {priorityCount > 0 && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-red-800">
              <AlertTriangle className="w-5 h-5" />
              <span className="font-medium">
                Tienes {priorityCount} notificación(es) de alta prioridad sin leer
              </span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Lista de notificaciones */}
      <div className="space-y-2">
        <AnimatePresence>
          {notifications.map((notification, index) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
              index={index}
              onMarkAsRead={onMarkAsRead}
              onDelete={onDelete}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Estado vacío */}
      {notifications.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <BellOff className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No hay notificaciones
            </h3>
            <p className="text-gray-600">
              {searchQuery || filterType !== 'all' || filterCategory !== 'all' || showOnlyUnread
                ? 'No se encontraron notificaciones con los filtros actuales.'
                : 'Todas las notificaciones aparecerán aquí.'
              }
            </p>
          </CardContent>
        </Card>
      )}
    </>
  );
};

export default NotificationList;
