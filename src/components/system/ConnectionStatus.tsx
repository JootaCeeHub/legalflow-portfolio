
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Database, 
  Lock, 
  CreditCard, 
  Cloud, 
  TestTube,
  CheckCircle,
  AlertCircle,
  Clock
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { environment, validateEnvironment } from '@/config/environment';

interface IntegrationStatus {
  id: string;
  name: string;
  description: string;
  status: 'connected' | 'pending' | 'error' | 'not-configured';
  icon: React.ReactNode;
  priority: 'critical' | 'important' | 'optional';
  setupUrl?: string;
  requirements?: string[];
}

const ConnectionStatus: React.FC = () => {
  const envValidation = validateEnvironment();

  const integrations: IntegrationStatus[] = [
    {
      id: 'supabase',
      name: 'Supabase Database',
      description: 'Base de datos PostgreSQL y autenticación',
      status: environment.supabase.url.includes('placeholder') ? 'pending' : 'connected',
      icon: <Database className="w-5 h-5" />,
      priority: 'critical',
      requirements: ['Proyecto Supabase creado', 'Variables de entorno configuradas'],
    },
    {
      id: 'auth',
      name: 'Autenticación Real',
      description: 'Sistema de login y registro con Supabase Auth',
      status: environment.supabase.url.includes('placeholder') ? 'pending' : 'connected',
      icon: <Lock className="w-5 h-5" />,
      priority: 'critical',
      requirements: ['Supabase Auth habilitado', 'Políticas RLS configuradas'],
    },
    {
      id: 'stripe',
      name: 'Pagos Stripe',
      description: 'Procesamiento de pagos y suscripciones',
      status: environment.stripe.publishableKey.includes('placeholder') ? 'pending' : 'connected',
      icon: <CreditCard className="w-5 h-5" />,
      priority: 'important',
      requirements: ['Cuenta Stripe creada', 'Webhooks configurados', 'Edge Functions implementadas'],
    },
    {
      id: 'storage',
      name: 'Almacenamiento',
      description: 'Subida y gestión de archivos con Supabase Storage',
      status: environment.supabase.url.includes('placeholder') ? 'pending' : 'connected',
      icon: <Cloud className="w-5 h-5" />,
      priority: 'important',
      requirements: ['Supabase Storage habilitado', 'Buckets configurados', 'Políticas de acceso'],
    },
    {
      id: 'testing',
      name: 'Testing Suite',
      description: 'Pruebas automatizadas y calidad de código',
      status: 'pending',
      icon: <TestTube className="w-5 h-5" />,
      priority: 'optional',
      requirements: ['Jest configurado', 'Testing Library', 'E2E tests'],
    },
  ];

  const getStatusColor = (status: IntegrationStatus['status']) => {
    switch (status) {
      case 'connected': return 'text-green-600 bg-green-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'error': return 'text-red-600 bg-red-100';
      case 'not-configured': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: IntegrationStatus['status']) => {
    switch (status) {
      case 'connected': return <CheckCircle className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'error': return <AlertCircle className="w-4 h-4" />;
      case 'not-configured': return <AlertCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const getStatusText = (status: IntegrationStatus['status']) => {
    switch (status) {
      case 'connected': return 'Conectado';
      case 'pending': return 'Pendiente';
      case 'error': return 'Error';
      case 'not-configured': return 'No configurado';
      default: return 'Desconocido';
    }
  };

  const criticalCount = integrations.filter(i => i.priority === 'critical' && i.status === 'connected').length;
  const totalCritical = integrations.filter(i => i.priority === 'critical').length;
  const overallProgress = (criticalCount / totalCritical) * 100;

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5" />
              Estado de Integraciones
            </CardTitle>
            <CardDescription>
              Progreso hacia una aplicación completamente funcional
            </CardDescription>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary">
              {criticalCount}/{totalCritical}
            </div>
            <div className="text-sm text-muted-foreground">
              Críticas completadas
            </div>
          </div>
        </div>
        
        {/* Progress bar */}
        <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
          <motion.div
            className="bg-primary h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${overallProgress}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Environment validation */}
        {!envValidation.isValid && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h4 className="font-medium text-yellow-800 mb-2">Configuración Requerida</h4>
            <ul className="text-sm text-yellow-700 space-y-1">
              {envValidation.errors.map((error, index) => (
                <li key={index}>• {error}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Integration status */}
        <div className="grid gap-4">
          {integrations.map((integration) => (
            <motion.div
              key={integration.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="border rounded-lg p-4"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 text-muted-foreground">
                    {integration.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium">{integration.name}</h4>
                      <Badge 
                        variant="secondary" 
                        className={`text-xs ${getStatusColor(integration.status)}`}
                      >
                        {getStatusIcon(integration.status)}
                        <span className="ml-1">{getStatusText(integration.status)}</span>
                      </Badge>
                      {integration.priority === 'critical' && (
                        <Badge variant="destructive" className="text-xs">
                          Crítico
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      {integration.description}
                    </p>
                    
                    {integration.requirements && (
                      <div className="text-xs text-muted-foreground">
                        <strong>Requisitos:</strong>
                        <ul className="list-disc list-inside mt-1 space-y-0.5">
                          {integration.requirements.map((req, index) => (
                            <li key={index}>{req}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
                
                {integration.status === 'pending' && integration.setupUrl && (
                  <Button size="sm" variant="outline" asChild>
                    <a href={integration.setupUrl} target="_blank" rel="noopener noreferrer">
                      Configurar
                    </a>
                  </Button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Next steps */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-medium text-blue-800 mb-2">Próximos Pasos</h4>
          <ol className="text-sm text-blue-700 space-y-2">
            <li>1. Haz clic en el botón verde "Supabase" en la parte superior derecha</li>
            <li>2. Conecta tu proyecto de Lovable con Supabase</li>
            <li>3. Configura las variables de entorno necesarias</li>
            <li>4. Implementa las Edge Functions para Stripe</li>
            <li>5. Configura los webhooks de Stripe</li>
          </ol>
        </div>
      </CardContent>
    </Card>
  );
};

export default ConnectionStatus;
