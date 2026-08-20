
import { Database } from '@/types/supabase';

export type UserRole = 'user' | 'lawyer' | 'admin' | 'premium';
export type Permission = string;

// Comprehensive permissions system
export const PERMISSIONS = {
  // Document permissions
  DOCUMENTS_READ: 'documents:read',
  DOCUMENTS_CREATE: 'documents:create',
  DOCUMENTS_UPDATE: 'documents:update',
  DOCUMENTS_DELETE: 'documents:delete',
  DOCUMENTS_SIGN: 'documents:sign',
  DOCUMENTS_SHARE: 'documents:share',
  
  // Payment permissions
  PAYMENTS_READ: 'payments:read',
  PAYMENTS_CREATE: 'payments:create',
  PAYMENTS_MANAGE: 'payments:manage',
  PAYMENTS_REFUND: 'payments:refund',
  
  // Consultation permissions
  CONSULTATIONS_READ: 'consultations:read',
  CONSULTATIONS_CREATE: 'consultations:create',
  CONSULTATIONS_MANAGE: 'consultations:manage',
  CONSULTATIONS_ASSIGN: 'consultations:assign',
  
  // User management permissions
  USERS_READ: 'users:read',
  USERS_CREATE: 'users:create',
  USERS_UPDATE: 'users:update',
  USERS_DELETE: 'users:delete',
  USERS_IMPERSONATE: 'users:impersonate',
  
  // System permissions
  SYSTEM_ADMIN: 'system:admin',
  SYSTEM_AUDIT: 'system:audit',
  SYSTEM_BACKUP: 'system:backup',
  SYSTEM_SETTINGS: 'system:settings',
  
  // Analytics permissions
  ANALYTICS_READ: 'analytics:read',
  ANALYTICS_EXPORT: 'analytics:export',
  
  // Legal assistant permissions
  LEGAL_ASSISTANT_USE: 'legal_assistant:use',
  LEGAL_ASSISTANT_ADVANCED: 'legal_assistant:advanced',
} as const;

// Role-based permission mapping - defined after PERMISSIONS
export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  user: [
    PERMISSIONS.DOCUMENTS_READ,
    PERMISSIONS.DOCUMENTS_CREATE,
    PERMISSIONS.DOCUMENTS_UPDATE,
    PERMISSIONS.DOCUMENTS_SIGN,
    PERMISSIONS.PAYMENTS_READ,
    PERMISSIONS.PAYMENTS_CREATE,
    PERMISSIONS.CONSULTATIONS_READ,
    PERMISSIONS.CONSULTATIONS_CREATE,
    PERMISSIONS.LEGAL_ASSISTANT_USE,
  ],
  premium: [
    // Include all user permissions
    ...[] as Permission[], // This will be filled by the getter below
    PERMISSIONS.DOCUMENTS_SHARE,
    PERMISSIONS.LEGAL_ASSISTANT_ADVANCED,
    PERMISSIONS.ANALYTICS_READ,
  ],
  lawyer: [
    // Include all premium permissions
    ...[] as Permission[], // This will be filled by the getter below
    PERMISSIONS.CONSULTATIONS_MANAGE,
    PERMISSIONS.DOCUMENTS_DELETE,
    PERMISSIONS.PAYMENTS_MANAGE,
    PERMISSIONS.USERS_READ,
  ],
  admin: [
    // Include all lawyer permissions
    ...[] as Permission[], // This will be filled by the getter below
    PERMISSIONS.USERS_CREATE,
    PERMISSIONS.USERS_UPDATE,
    PERMISSIONS.USERS_DELETE,
    PERMISSIONS.USERS_IMPERSONATE,
    PERMISSIONS.CONSULTATIONS_ASSIGN,
    PERMISSIONS.PAYMENTS_REFUND,
    PERMISSIONS.SYSTEM_ADMIN,
    PERMISSIONS.SYSTEM_AUDIT,
    PERMISSIONS.SYSTEM_BACKUP,
    PERMISSIONS.SYSTEM_SETTINGS,
    PERMISSIONS.ANALYTICS_EXPORT,
  ],
};

// Fix the inheritance after initial definition
ROLE_PERMISSIONS.premium = [
  ...ROLE_PERMISSIONS.user,
  PERMISSIONS.DOCUMENTS_SHARE,
  PERMISSIONS.LEGAL_ASSISTANT_ADVANCED,
  PERMISSIONS.ANALYTICS_READ,
];

ROLE_PERMISSIONS.lawyer = [
  ...ROLE_PERMISSIONS.premium,
  PERMISSIONS.CONSULTATIONS_MANAGE,
  PERMISSIONS.DOCUMENTS_DELETE,
  PERMISSIONS.PAYMENTS_MANAGE,
  PERMISSIONS.USERS_READ,
];

ROLE_PERMISSIONS.admin = [
  ...ROLE_PERMISSIONS.lawyer,
  PERMISSIONS.USERS_CREATE,
  PERMISSIONS.USERS_UPDATE,
  PERMISSIONS.USERS_DELETE,
  PERMISSIONS.USERS_IMPERSONATE,
  PERMISSIONS.CONSULTATIONS_ASSIGN,
  PERMISSIONS.PAYMENTS_REFUND,
  PERMISSIONS.SYSTEM_ADMIN,
  PERMISSIONS.SYSTEM_AUDIT,
  PERMISSIONS.SYSTEM_BACKUP,
  PERMISSIONS.SYSTEM_SETTINGS,
  PERMISSIONS.ANALYTICS_EXPORT,
];

export interface RBACContext {
  user: Database['public']['Tables']['profiles']['Row'] | null;
  hasPermission: (permission: Permission) => boolean;
  hasRole: (role: UserRole) => boolean;
  hasAnyPermission: (permissions: Permission[]) => boolean;
  hasAllPermissions: (permissions: Permission[]) => boolean;
  canAccess: (resource: string, action: string) => boolean;
}

export class RBACService {
  private static instance: RBACService;
  
  static getInstance(): RBACService {
    if (!RBACService.instance) {
      RBACService.instance = new RBACService();
    }
    return RBACService.instance;
  }

  getUserPermissions(user: Database['public']['Tables']['profiles']['Row'] | null): Permission[] {
    if (!user) return [];
    
    const rolePermissions = ROLE_PERMISSIONS[user.role] || [];
    const customPermissions = user.permissions || [];
    
    return [...new Set([...rolePermissions, ...customPermissions])];
  }

  hasPermission(user: Database['public']['Tables']['profiles']['Row'] | null, permission: Permission): boolean {
    const userPermissions = this.getUserPermissions(user);
    return userPermissions.includes(permission);
  }

  hasRole(user: Database['public']['Tables']['profiles']['Row'] | null, role: UserRole): boolean {
    return user?.role === role;
  }

  hasAnyPermission(user: Database['public']['Tables']['profiles']['Row'] | null, permissions: Permission[]): boolean {
    const userPermissions = this.getUserPermissions(user);
    return permissions.some(permission => userPermissions.includes(permission));
  }

  hasAllPermissions(user: Database['public']['Tables']['profiles']['Row'] | null, permissions: Permission[]): boolean {
    const userPermissions = this.getUserPermissions(user);
    return permissions.every(permission => userPermissions.includes(permission));
  }

  canAccess(user: Database['public']['Tables']['profiles']['Row'] | null, resource: string, action: string): boolean {
    const permission = `${resource}:${action}` as Permission;
    return this.hasPermission(user, permission);
  }

  createContext(user: Database['public']['Tables']['profiles']['Row'] | null): RBACContext {
    return {
      user,
      hasPermission: (permission: Permission) => this.hasPermission(user, permission),
      hasRole: (role: UserRole) => this.hasRole(user, role),
      hasAnyPermission: (permissions: Permission[]) => this.hasAnyPermission(user, permissions),
      hasAllPermissions: (permissions: Permission[]) => this.hasAllPermissions(user, permissions),
      canAccess: (resource: string, action: string) => this.canAccess(user, resource, action),
    };
  }

  // Security middleware for route protection
  requirePermission(permission: Permission) {
    return (user: Database['public']['Tables']['profiles']['Row'] | null) => {
      if (!this.hasPermission(user, permission)) {
        throw new Error(`Access denied. Required permission: ${permission}`);
      }
      return true;
    };
  }

  requireRole(role: UserRole) {
    return (user: Database['public']['Tables']['profiles']['Row'] | null) => {
      if (!this.hasRole(user, role)) {
        throw new Error(`Access denied. Required role: ${role}`);
      }
      return true;
    };
  }
}

export const rbacService = RBACService.getInstance();
