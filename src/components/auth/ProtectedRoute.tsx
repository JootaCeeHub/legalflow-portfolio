
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSupabaseAuth } from '@/hooks/useSupabaseAuth';
import { useRBAC } from '@/hooks/useRBAC';
import { Permission, UserRole } from '@/services/rbac';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Lock, ShieldAlert } from 'lucide-react';
import LoadingSpinner from '@/components/ui/loading-spinner';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredPermission?: Permission;
  requiredRole?: UserRole;
  requiredPermissions?: Permission[];
  fallbackUrl?: string;
  showUnauthorized?: boolean;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requiredPermission,
  requiredRole,
  requiredPermissions = [],
  fallbackUrl = '/',
  showUnauthorized = true
}) => {
  const { user, loading } = useSupabaseAuth();
  const { hasPermission, hasRole, hasAllPermissions } = useRBAC();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Check role requirement
  if (requiredRole && !hasRole(requiredRole)) {
    if (!showUnauthorized) {
      return <Navigate to={fallbackUrl} replace />;
    }
    
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <Alert variant="destructive">
            <ShieldAlert className="h-4 w-4" />
            <AlertDescription>
              No tienes permisos para acceder a esta página. Se requiere el rol: {requiredRole}
            </AlertDescription>
          </Alert>
        </div>
      </div>
    );
  }

  // Check single permission requirement
  if (requiredPermission && !hasPermission(requiredPermission)) {
    if (!showUnauthorized) {
      return <Navigate to={fallbackUrl} replace />;
    }
    
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <Alert variant="destructive">
            <Lock className="h-4 w-4" />
            <AlertDescription>
              No tienes permisos para acceder a esta funcionalidad.
            </AlertDescription>
          </Alert>
        </div>
      </div>
    );
  }

  // Check multiple permissions requirement
  if (requiredPermissions.length > 0 && !hasAllPermissions(requiredPermissions)) {
    if (!showUnauthorized) {
      return <Navigate to={fallbackUrl} replace />;
    }
    
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <Alert variant="destructive">
            <Lock className="h-4 w-4" />
            <AlertDescription>
              No tienes todos los permisos necesarios para acceder a esta funcionalidad.
            </AlertDescription>
          </Alert>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

export default ProtectedRoute;
