
import React, { useState, useEffect } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Activity, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';
import { appHealthService, AppHealthStatus } from '@/services/monitoring/appHealthService';
import { Link } from 'react-router-dom';

const SystemStatusIndicator: React.FC = () => {
  const [healthStatus, setHealthStatus] = useState<AppHealthStatus | null>(null);

  useEffect(() => {
    const unsubscribe = appHealthService.subscribe((status) => {
      setHealthStatus(status);
    });

    return unsubscribe;
  }, []);

  const getStatusIcon = (status: 'healthy' | 'warning' | 'critical') => {
    switch (status) {
      case 'healthy':
        return <CheckCircle className="h-3 w-3 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="h-3 w-3 text-yellow-500" />;
      case 'critical':
        return <XCircle className="h-3 w-3 text-red-500" />;
    }
  };

  const getStatusColor = (status: 'healthy' | 'warning' | 'critical') => {
    switch (status) {
      case 'healthy':
        return 'bg-green-100 text-green-800 hover:bg-green-200';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200';
      case 'critical':
        return 'bg-red-100 text-red-800 hover:bg-red-200';
    }
  };

  if (!healthStatus) {
    return (
      <Badge variant="secondary" className="text-xs">
        <Activity className="h-3 w-3 mr-1" />
        Cargando...
      </Badge>
    );
  }

  const criticalCount = healthStatus.metrics.filter(m => m.status === 'critical').length;
  const warningCount = healthStatus.metrics.filter(m => m.status === 'warning').length;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button 
          variant="ghost" 
          size="sm"
          className={`h-6 px-2 text-xs ${getStatusColor(healthStatus.overall)}`}
        >
          {getStatusIcon(healthStatus.overall)}
          <span className="ml-1 capitalize">{healthStatus.overall}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-4" align="end">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-medium">Estado del Sistema</h4>
            <Badge className={getStatusColor(healthStatus.overall)}>
              {healthStatus.overall}
            </Badge>
          </div>
          
          <div className="text-sm text-gray-600">
            <div className="flex justify-between">
              <span>Métricas monitoreadas:</span>
              <span>{healthStatus.metrics.length}</span>
            </div>
            {criticalCount > 0 && (
              <div className="flex justify-between text-red-600">
                <span>Problemas críticos:</span>
                <span>{criticalCount}</span>
              </div>
            )}
            {warningCount > 0 && (
              <div className="flex justify-between text-yellow-600">
                <span>Advertencias:</span>
                <span>{warningCount}</span>
              </div>
            )}
          </div>

          <div className="space-y-2">
            {healthStatus.metrics.slice(0, 3).map((metric) => (
              <div key={metric.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1">
                  {getStatusIcon(metric.status)}
                  {metric.name}
                </span>
                <span className="text-gray-500">
                  {metric.name === 'Memory Usage' ? `${metric.value.toFixed(1)}%` :
                   metric.name === 'Network Connectivity' ? `${metric.value.toFixed(0)}ms` :
                   metric.name === 'Local Storage' ? (metric.value === 1 ? 'OK' : 'Error') :
                   'OK'}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t">
            <Link to="/system-status">
              <Button size="sm" className="w-full">
                Ver Dashboard Completo
              </Button>
            </Link>
          </div>

          <div className="text-xs text-gray-500 text-center">
            Última actualización: {healthStatus.timestamp.toLocaleTimeString()}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default SystemStatusIndicator;
