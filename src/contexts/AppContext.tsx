
import React, { createContext, useContext, useReducer, ReactNode, useCallback } from 'react';

// Tipos de notificaciones
export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  actions?: NotificationAction[];
  priority: 'low' | 'medium' | 'high';
  category: 'system' | 'document' | 'payment' | 'tramite' | 'general';
}

export interface NotificationAction {
  label: string;
  action: () => void;
  variant?: 'default' | 'destructive';
}

// Estado de la aplicación
export interface AppState {
  notifications: Notification[];
  isLoading: boolean;
  theme: 'light' | 'dark' | 'system';
  language: 'es' | 'en';
  sidebarCollapsed: boolean;
  activeFilters: Record<string, any>;
  recentActivities: ActivityItem[];
  quickActions: QuickAction[];
}

export interface ActivityItem {
  id: string;
  type: 'document' | 'tramite' | 'payment' | 'user_action';
  title: string;
  description: string;
  timestamp: Date;
  status: 'completed' | 'pending' | 'failed';
  metadata?: Record<string, any>;
}

export interface QuickAction {
  id: string;
  label: string;
  icon: string;
  action: () => void;
  shortcut?: string;
  category: 'document' | 'tramite' | 'payment' | 'general';
}

// Acciones del reducer
export type AppAction =
  | { type: 'ADD_NOTIFICATION'; payload: Omit<Notification, 'id' | 'timestamp' | 'read'> }
  | { type: 'MARK_NOTIFICATION_READ'; payload: string }
  | { type: 'REMOVE_NOTIFICATION'; payload: string }
  | { type: 'CLEAR_ALL_NOTIFICATIONS' }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_THEME'; payload: 'light' | 'dark' | 'system' }
  | { type: 'SET_LANGUAGE'; payload: 'es' | 'en' }
  | { type: 'TOGGLE_SIDEBAR' }
  | { type: 'SET_FILTERS'; payload: Record<string, any> }
  | { type: 'ADD_ACTIVITY'; payload: Omit<ActivityItem, 'id' | 'timestamp'> }
  | { type: 'SET_QUICK_ACTIONS'; payload: QuickAction[] };

// Estado inicial
const initialState: AppState = {
  notifications: [],
  isLoading: false,
  theme: 'system',
  language: 'es',
  sidebarCollapsed: false,
  activeFilters: {},
  recentActivities: [],
  quickActions: [
    {
      id: 'new-document',
      label: 'Nuevo Documento',
      icon: 'FileText',
      action: () => console.log('New document'),
      shortcut: 'Ctrl+N',
      category: 'document'
    },
    {
      id: 'new-tramite',
      label: 'Nuevo Trámite',
      icon: 'Plus',
      action: () => console.log('New tramite'),
      shortcut: 'Ctrl+T',
      category: 'tramite'
    }
  ]
};

// Reducer
const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [
          {
            ...action.payload,
            id: Date.now().toString(),
            timestamp: new Date(),
            read: false
          },
          ...state.notifications
        ].slice(0, 50) // Limitar a 50 notificaciones
      };

    case 'MARK_NOTIFICATION_READ':
      return {
        ...state,
        notifications: state.notifications.map(n =>
          n.id === action.payload ? { ...n, read: true } : n
        )
      };

    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter(n => n.id !== action.payload)
      };

    case 'CLEAR_ALL_NOTIFICATIONS':
      return {
        ...state,
        notifications: []
      };

    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload
      };

    case 'SET_THEME':
      return {
        ...state,
        theme: action.payload
      };

    case 'SET_LANGUAGE':
      return {
        ...state,
        language: action.payload
      };

    case 'TOGGLE_SIDEBAR':
      return {
        ...state,
        sidebarCollapsed: !state.sidebarCollapsed
      };

    case 'SET_FILTERS':
      return {
        ...state,
        activeFilters: action.payload
      };

    case 'ADD_ACTIVITY':
      return {
        ...state,
        recentActivities: [
          {
            ...action.payload,
            id: Date.now().toString(),
            timestamp: new Date()
          },
          ...state.recentActivities
        ].slice(0, 20) // Limitar a 20 actividades recientes
      };

    case 'SET_QUICK_ACTIONS':
      return {
        ...state,
        quickActions: action.payload
      };

    default:
      return state;
  }
};

// Contexto
interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  addActivity: (activity: Omit<ActivityItem, 'id' | 'timestamp'>) => void;
  setLoading: (loading: boolean) => void;
  toggleSidebar: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

// Provider
export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const addNotification = useCallback((notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    dispatch({ type: 'ADD_NOTIFICATION', payload: notification });
  }, []);

  const addActivity = useCallback((activity: Omit<ActivityItem, 'id' | 'timestamp'>) => {
    dispatch({ type: 'ADD_ACTIVITY', payload: activity });
  }, []);

  const setLoading = useCallback((loading: boolean) => {
    dispatch({ type: 'SET_LOADING', payload: loading });
  }, []);

  const toggleSidebar = useCallback(() => {
    dispatch({ type: 'TOGGLE_SIDEBAR' });
  }, []);

  const value: AppContextType = {
    state,
    dispatch,
    addNotification,
    addActivity,
    setLoading,
    toggleSidebar
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

// Hook personalizado
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
