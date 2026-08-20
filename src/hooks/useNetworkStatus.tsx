
import { useState, useEffect } from 'react';
import { useAppContext } from '@/contexts/AppContext';

interface NetworkStatus {
  isOnline: boolean;
  isSlowConnection: boolean;
  effectiveType: string;
  downlink: number;
  rtt: number;
}

export const useNetworkStatus = () => {
  const { dispatch } = useAppContext();
  const [networkStatus, setNetworkStatus] = useState<NetworkStatus>({
    isOnline: navigator.onLine,
    isSlowConnection: false,
    effectiveType: 'unknown',
    downlink: 0,
    rtt: 0
  });

  useEffect(() => {
    const updateNetworkStatus = () => {
      const connection = (navigator as any).connection || 
                       (navigator as any).mozConnection || 
                       (navigator as any).webkitConnection;

      const newStatus: NetworkStatus = {
        isOnline: navigator.onLine,
        isSlowConnection: false,
        effectiveType: 'unknown',
        downlink: 0,
        rtt: 0
      };

      if (connection) {
        newStatus.effectiveType = connection.effectiveType || 'unknown';
        newStatus.downlink = connection.downlink || 0;
        newStatus.rtt = connection.rtt || 0;
        newStatus.isSlowConnection = connection.effectiveType === '2g' || 
                                   (connection.effectiveType === '3g' && connection.downlink < 1);
      }

      setNetworkStatus(newStatus);

      // Show notification on status change
      if (newStatus.isOnline !== networkStatus.isOnline) {
        dispatch({
          type: 'ADD_NOTIFICATION',
          payload: {
            type: newStatus.isOnline ? 'success' : 'warning',
            title: newStatus.isOnline ? 'Conexión restaurada' : 'Sin conexión',
            message: newStatus.isOnline 
              ? 'Conexión restaurada' 
              : 'Sin conexión a internet',
            priority: 'medium',
            category: 'system'
          }
        });
      }

      if (newStatus.isSlowConnection && !networkStatus.isSlowConnection) {
        dispatch({
          type: 'ADD_NOTIFICATION',
          payload: {
            type: 'info',
            title: 'Conexión lenta',
            message: 'Conexión lenta detectada',
            priority: 'low',
            category: 'system'
          }
        });
      }
    };

    // Initial check
    updateNetworkStatus();

    // Add event listeners
    window.addEventListener('online', updateNetworkStatus);
    window.addEventListener('offline', updateNetworkStatus);

    // Listen for connection changes
    const connection = (navigator as any).connection;
    if (connection) {
      connection.addEventListener('change', updateNetworkStatus);
    }

    return () => {
      window.removeEventListener('online', updateNetworkStatus);
      window.removeEventListener('offline', updateNetworkStatus);
      if (connection) {
        connection.removeEventListener('change', updateNetworkStatus);
      }
    };
  }, [dispatch, networkStatus.isOnline, networkStatus.isSlowConnection]);

  return networkStatus;
};
