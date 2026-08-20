
import { createContext, useContext, ReactNode, useMemo } from 'react';
import { useSupabaseAuth } from '@/hooks/useSupabaseAuth';
import { rbacService, type RBACContext as RBACContextType, Permission, UserRole } from '@/services/rbac';
import { Database } from '@/types/supabase';

const RBACContext = createContext<RBACContextType | null>(null);

interface RBACProviderProps {
  children: ReactNode;
}

export const RBACProvider: React.FC<RBACProviderProps> = ({ children }) => {
  const { user } = useSupabaseAuth();
  
  // Transform auth user to database profile format for RBAC
  const profile: Database['public']['Tables']['profiles']['Row'] | null = useMemo(() => {
    if (!user) return null;
    
    return {
      id: user.id,
      user_id: user.id,
      email: user.email,
      full_name: user.name,
      avatar_url: user.avatar,
      role: (user.role || 'user') as UserRole,
      subscription_tier: user.subscription,
      subscription_status: 'active',
      stripe_customer_id: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      preferences: user.preferences,
      permissions: []
    };
  }, [user]);

  const rbacContext = useMemo(() => rbacService.createContext(profile), [profile]);

  return (
    <RBACContext.Provider value={rbacContext}>
      {children}
    </RBACContext.Provider>
  );
};

export const useRBAC = (): RBACContextType => {
  const context = useContext(RBACContext);
  if (!context) {
    throw new Error('useRBAC must be used within a RBACProvider');
  }
  return context;
};

// Convenience hooks for common RBAC operations
export const usePermission = (permission: Permission): boolean => {
  const { hasPermission } = useRBAC();
  return hasPermission(permission);
};

export const useRole = (role: UserRole): boolean => {
  const { hasRole } = useRBAC();
  return hasRole(role);
};

export const usePermissions = (permissions: Permission[]): boolean => {
  const { hasAllPermissions } = useRBAC();
  return hasAllPermissions(permissions);
};

export const useAnyPermission = (permissions: Permission[]): boolean => {
  const { hasAnyPermission } = useRBAC();
  return hasAnyPermission(permissions);
};

export const useCanAccess = (resource: string, action: string): boolean => {
  const { canAccess } = useRBAC();
  return canAccess(resource, action);
};
