
import React from 'react';
import { environment, validateEnvironment, isMockMode } from '@/config/environment';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  AlertTriangle, 
  CheckCircle, 
  Database, 
  CreditCard, 
  Shield, 
  Settings 
} from 'lucide-react';

interface EnvironmentStatusProps {
  showDetails?: boolean;
  className?: string;
}

export const EnvironmentStatus: React.FC<EnvironmentStatusProps> = ({ 
  showDetails = false, 
  className = '' 
}) => {
  const status = validateEnvironment();

  if (!showDetails && status.isValid && !isMockMode()) {
    return null; // Don't show anything if everything is working
  }

  const getStatusIcon = (isConfigured: boolean) => {
    return isConfigured ? (
      <CheckCircle className="h-4 w-4 text-green-500" />
    ) : (
      <AlertTriangle className="h-4 w-4 text-yellow-500" />
    );
  };

  const getStatusBadge = (isConfigured: boolean, label: string) => {
    return (
      <Badge variant={isConfigured ? "default" : "secondary"} className="flex items-center gap-1">
        {getStatusIcon(isConfigured)}
        {label}
      </Badge>
    );
  };

  if (!showDetails) {
    // Compact notification mode
    return (
      <Alert className={`mb-4 ${className}`}>
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription>
          {isMockMode() && (
            <span className="block mb-2">
              🔧 <strong>Modo Demo Activo:</strong> La aplicación está funcionando con datos simulados.
            </span>
          )}
          {status.warnings.length > 0 && (
            <ul className="list-disc list-inside space-y-1">
              {status.warnings.map((warning, index) => (
                <li key={index} className="text-sm">{warning}</li>
              ))}
            </ul>
          )}
        </AlertDescription>
      </Alert>
    );
  }

  // Detailed status mode
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="h-5 w-5" />
          Estado del Sistema
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="font-semibold flex items-center gap-2">
              <Database className="h-4 w-4" />
              Base de Datos
            </h4>
            {getStatusBadge(environment.supabase.isConfigured, 'Supabase')}
            <p className="text-sm text-muted-foreground">
              {environment.supabase.isConfigured 
                ? 'Conectado y funcionando' 
                : 'Usando almacenamiento local simulado'
              }
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold flex items-center gap-2">
              <CreditCard className="h-4 w-4" />
              Pagos
            </h4>
            {getStatusBadge(environment.stripe.isConfigured, 'Stripe')}
            <p className="text-sm text-muted-foreground">
              {environment.stripe.isConfigured 
                ? 'Procesamiento de pagos activo' 
                : 'Usando procesamiento simulado'
              }
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold flex items-center gap-2">
              <Shield className="h-4 w-4" />
              Autenticación
            </h4>
            {getStatusBadge(environment.supabase.isConfigured, 'Auth')}
            <p className="text-sm text-muted-foreground">
              {environment.supabase.isConfigured 
                ? 'Autenticación segura activa' 
                : 'Usando autenticación simulada'
              }
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold">Entorno</h4>
            <Badge variant="outline">
              {environment.app.environment.toUpperCase()}
            </Badge>
            <p className="text-sm text-muted-foreground">
              Versión {environment.app.version}
            </p>
          </div>
        </div>

        {status.warnings.length > 0 && (
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              <strong>Advertencias:</strong>
              <ul className="list-disc list-inside mt-2 space-y-1">
                {status.warnings.map((warning, index) => (
                  <li key={index} className="text-sm">{warning}</li>
                ))}
              </ul>
            </AlertDescription>
          </Alert>
        )}

        {status.errors.length > 0 && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              <strong>Errores:</strong>
              <ul className="list-disc list-inside mt-2 space-y-1">
                {status.errors.map((error, index) => (
                  <li key={index} className="text-sm">{error}</li>
                ))}
              </ul>
            </AlertDescription>
          </Alert>
        )}

        {isMockMode() && (
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              <strong>Modo Demo:</strong> Para activar todas las funcionalidades, 
              conecta tu proyecto a Supabase usando el botón verde en la parte superior derecha.
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
};

export default EnvironmentStatus;
