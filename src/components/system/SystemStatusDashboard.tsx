
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  CheckCircle, 
  AlertTriangle, 
  XCircle, 
  RefreshCw, 
  Activity,
  Zap,
  Shield,
  Users,
  BarChart3,
  Settings
} from 'lucide-react';
import { appHealthService, AppHealthStatus } from '@/services/monitoring/appHealthService';
import { functionalityValidator, ValidationResult } from '@/services/validation/functionalityValidator';
import { optimizedAnalyticsService } from '@/services/analytics/optimizedAnalyticsService';

const SystemStatusDashboard: React.FC = () => {
  const [healthStatus, setHealthStatus] = useState<AppHealthStatus | null>(null);
  const [validationResults, setValidationResults] = useState<ValidationResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  useEffect(() => {
    const unsubscribe = appHealthService.subscribe((status) => {
      setHealthStatus(status);
      setLastUpdate(new Date());
    });

    // Initial load
    loadSystemStatus();

    return unsubscribe;
  }, []);

  const loadSystemStatus = async () => {
    setIsLoading(true);
    try {
      const [health, validation] = await Promise.all([
        appHealthService.generateHealthReport(),
        functionalityValidator.generateValidationReport()
      ]);
      
      setHealthStatus(health);
      setValidationResults(validation.results);
    } catch (error) {
      console.error('Failed to load system status:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const refreshStatus = () => {
    loadSystemStatus();
  };

  const getStatusIcon = (status: 'healthy' | 'warning' | 'critical') => {
    switch (status) {
      case 'healthy':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case 'critical':
        return <XCircle className="h-4 w-4 text-red-500" />;
    }
  };

  const getStatusColor = (status: 'healthy' | 'warning' | 'critical') => {
    switch (status) {
      case 'healthy':
        return 'bg-green-100 text-green-800';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800';
      case 'critical':
        return 'bg-red-100 text-red-800';
    }
  };

  const renderHealthMetrics = () => {
    if (!healthStatus) return null;

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {healthStatus.metrics.map((metric) => (
          <Card key={metric.name}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{metric.name}</CardTitle>
              {getStatusIcon(metric.status)}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {metric.name === 'Memory Usage' ? `${metric.value.toFixed(1)}%` :
                 metric.name === 'Network Connectivity' ? `${metric.value.toFixed(0)}ms` :
                 metric.name === 'Local Storage' ? (metric.value === 1 ? 'Working' : 'Failed') :
                 metric.name === 'Page Performance' ? `${metric.value.toFixed(0)}ms` :
                 metric.name === 'Error Rate' ? `${metric.value.toFixed(1)}/min` :
                 metric.value.toString()}
              </div>
              <Badge className={getStatusColor(metric.status)}>
                {metric.status}
              </Badge>
              {metric.name === 'Memory Usage' && (
                <Progress value={metric.value} className="mt-2" />
              )}
              <p className="text-xs text-gray-500 mt-1">
                Last checked: {metric.lastChecked.toLocaleTimeString()}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  };

  const renderValidationResults = () => {
    const criticalIssues = validationResults.filter(r => !r.isValid);
    const warningIssues = validationResults.filter(r => r.isValid && r.warnings.length > 0);

    return (
      <div className="space-y-4">
        {criticalIssues.length > 0 && (
          <Alert variant="destructive">
            <XCircle className="h-4 w-4" />
            <AlertDescription>
              {criticalIssues.length} critical functionality issues detected. 
              Immediate attention required.
            </AlertDescription>
          </Alert>
        )}

        {warningIssues.length > 0 && (
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              {warningIssues.length} components have warnings that should be addressed.
            </AlertDescription>
          </Alert>
        )}

        <div className="grid gap-4">
          {validationResults.map((result) => (
            <Card key={result.component}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm">{result.component}</CardTitle>
                  {getStatusIcon(result.isValid ? 'healthy' : 'critical')}
                </div>
              </CardHeader>
              <CardContent>
                {result.errors.length > 0 && (
                  <div className="mb-2">
                    <p className="text-sm font-medium text-red-600 mb-1">Errors:</p>
                    <ul className="text-xs text-red-500 space-y-1">
                      {result.errors.map((error, index) => (
                        <li key={index}>• {error}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {result.warnings.length > 0 && (
                  <div>
                    <p className="text-sm font-medium text-yellow-600 mb-1">Warnings:</p>
                    <ul className="text-xs text-yellow-600 space-y-1">
                      {result.warnings.map((warning, index) => (
                        <li key={index}>• {warning}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <p className="text-xs text-gray-500 mt-2">
                  Tested: {result.timestamp.toLocaleTimeString()}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  };

  const renderAnalytics = () => {
    const performanceMetrics = optimizedAnalyticsService.getPerformanceMetrics();
    const userMetrics = optimizedAnalyticsService.getUserMetrics();

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-4 w-4" />
              Performance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm">Page Load Time:</span>
                <span className="text-sm font-medium">
                  {performanceMetrics.pageLoadTime?.toFixed(0)}ms
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">FCP:</span>
                <span className="text-sm font-medium">
                  {performanceMetrics.firstContentfulPaint?.toFixed(0) || 0}ms
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">LCP:</span>
                <span className="text-sm font-medium">
                  {performanceMetrics.largestContentfulPaint?.toFixed(0) || 0}ms
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              User Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm">Time on Site:</span>
                <span className="text-sm font-medium">
                  {Math.round((userMetrics.timeOnSite || 0) / 60000)}min
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Page Views:</span>
                <span className="text-sm font-medium">
                  {userMetrics.pageViews || 0}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Bounce Rate:</span>
                <span className="text-sm font-medium">
                  {((userMetrics.bounceRate || 0) * 100).toFixed(1)}%
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">System Status Dashboard</h1>
          <p className="text-gray-600">
            Monitor application health, functionality, and performance
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge className={healthStatus ? getStatusColor(healthStatus.overall) : 'bg-gray-100'}>
            {healthStatus?.overall || 'Loading...'}
          </Badge>
          <Button onClick={refreshStatus} disabled={isLoading} size="sm">
            <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>

      <div className="text-sm text-gray-500">
        Last updated: {lastUpdate.toLocaleString()}
      </div>

      <Tabs defaultValue="health" className="space-y-4">
        <TabsList>
          <TabsTrigger value="health" className="flex items-center gap-2">
            <Activity className="h-4 w-4" />
            Health
          </TabsTrigger>
          <TabsTrigger value="functionality" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Functionality
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            Analytics
          </TabsTrigger>
        </TabsList>

        <TabsContent value="health" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>System Health Overview</CardTitle>
              <CardDescription>
                Real-time monitoring of critical system components
              </CardDescription>
            </CardHeader>
            <CardContent>
              {renderHealthMetrics()}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="functionality" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Functionality Validation</CardTitle>
              <CardDescription>
                Automated testing of core application features
              </CardDescription>
            </CardHeader>
            <CardContent>
              {renderValidationResults()}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Analytics & Performance</CardTitle>
              <CardDescription>
                User behavior and performance insights
              </CardDescription>
            </CardHeader>
            <CardContent>
              {renderAnalytics()}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SystemStatusDashboard;
