
import { optimizedAnalyticsService } from '@/services/analytics/optimizedAnalyticsService';
import { errorHandler } from '@/utils/errorHandler';

export interface HealthMetric {
  name: string;
  value: number;
  status: 'healthy' | 'warning' | 'critical';
  lastChecked: Date;
  details?: Record<string, any>;
}

export interface AppHealthStatus {
  overall: 'healthy' | 'warning' | 'critical';
  metrics: HealthMetric[];
  timestamp: Date;
}

class AppHealthService {
  private healthMetrics: Map<string, HealthMetric> = new Map();
  private checkInterval: NodeJS.Timeout | null = null;
  private observers: ((status: AppHealthStatus) => void)[] = [];

  constructor() {
    this.initializeHealthChecks();
  }

  private initializeHealthChecks() {
    // Check every 30 seconds
    this.checkInterval = setInterval(() => {
      this.performHealthChecks();
    }, 30000);

    // Initial check
    this.performHealthChecks();
  }

  private async performHealthChecks() {
    try {
      await Promise.all([
        this.checkMemoryUsage(),
        this.checkNetworkConnectivity(),
        this.checkLocalStorageHealth(),
        this.checkPerformanceMetrics(),
        this.checkErrorRates()
      ]);

      this.notifyObservers();
    } catch (error) {
      errorHandler.handleError(error as Error, 'medium', {
        context: 'AppHealthService.performHealthChecks'
      });
    }
  }

  private async checkMemoryUsage() {
    if ((performance as any).memory) {
      const memory = (performance as any).memory;
      const usedMB = Math.round(memory.usedJSHeapSize / 1024 / 1024);
      const limitMB = Math.round(memory.jsHeapSizeLimit / 1024 / 1024);
      const usagePercent = (usedMB / limitMB) * 100;

      let status: 'healthy' | 'warning' | 'critical' = 'healthy';
      if (usagePercent > 90) status = 'critical';
      else if (usagePercent > 70) status = 'warning';

      this.healthMetrics.set('memory', {
        name: 'Memory Usage',
        value: usagePercent,
        status,
        lastChecked: new Date(),
        details: {
          usedMB,
          limitMB,
          totalMB: Math.round(memory.totalJSHeapSize / 1024 / 1024)
        }
      });
    }
  }

  private async checkNetworkConnectivity() {
    const startTime = performance.now();
    try {
      const response = await fetch('/ping', { 
        method: 'HEAD',
        cache: 'no-cache'
      });
      const endTime = performance.now();
      const latency = endTime - startTime;

      let status: 'healthy' | 'warning' | 'critical' = 'healthy';
      if (latency > 2000) status = 'critical';
      else if (latency > 1000) status = 'warning';

      this.healthMetrics.set('network', {
        name: 'Network Connectivity',
        value: latency,
        status,
        lastChecked: new Date(),
        details: {
          responseOk: response.ok,
          httpStatus: response.status
        }
      });
    } catch (error) {
      this.healthMetrics.set('network', {
        name: 'Network Connectivity',
        value: -1,
        status: 'critical',
        lastChecked: new Date(),
        details: {
          error: (error as Error).message
        }
      });
    }
  }

  private async checkLocalStorageHealth() {
    try {
      const testKey = '_health_test_';
      const testValue = Date.now().toString();
      
      localStorage.setItem(testKey, testValue);
      const retrieved = localStorage.getItem(testKey);
      localStorage.removeItem(testKey);

      const isWorking = retrieved === testValue;
      
      this.healthMetrics.set('localStorage', {
        name: 'Local Storage',
        value: isWorking ? 1 : 0,
        status: isWorking ? 'healthy' : 'critical',
        lastChecked: new Date(),
        details: {
          available: typeof Storage !== 'undefined',
          quota: this.getStorageQuota()
        }
      });
    } catch (error) {
      this.healthMetrics.set('localStorage', {
        name: 'Local Storage',
        value: 0,
        status: 'critical',
        lastChecked: new Date(),
        details: {
          error: (error as Error).message
        }
      });
    }
  }

  private getStorageQuota(): number {
    if ('storage' in navigator && 'estimate' in navigator.storage) {
      navigator.storage.estimate().then(estimate => {
        return estimate.usage && estimate.quota 
          ? (estimate.usage / estimate.quota) * 100 
          : 0;
      });
    }
    return 0;
  }

  private async checkPerformanceMetrics() {
    const performanceEntries = performance.getEntriesByType('navigation');
    if (performanceEntries.length > 0) {
      const entry = performanceEntries[0] as PerformanceNavigationTiming;
      const loadTime = entry.loadEventEnd - entry.loadEventStart;

      let status: 'healthy' | 'warning' | 'critical' = 'healthy';
      if (loadTime > 5000) status = 'critical';
      else if (loadTime > 3000) status = 'warning';

      this.healthMetrics.set('performance', {
        name: 'Page Performance',
        value: loadTime,
        status,
        lastChecked: new Date(),
        details: {
          domContentLoaded: entry.domContentLoadedEventEnd - entry.domContentLoadedEventStart,
          firstContentfulPaint: this.getFirstContentfulPaint(),
          navigationType: entry.type
        }
      });
    }
  }

  private getFirstContentfulPaint(): number {
    const paintEntries = performance.getEntriesByType('paint');
    const fcpEntry = paintEntries.find(entry => entry.name === 'first-contentful-paint');
    return fcpEntry ? fcpEntry.startTime : 0;
  }

  private async checkErrorRates() {
    // Get error rate from error handler if available
    const errorCount = (errorHandler as any).getErrorCount?.() || 0;
    const sessionDuration = Date.now() - performance.timeOrigin;
    const errorRate = sessionDuration > 0 ? (errorCount / (sessionDuration / 60000)) : 0; // errors per minute

    let status: 'healthy' | 'warning' | 'critical' = 'healthy';
    if (errorRate > 5) status = 'critical';
    else if (errorRate > 2) status = 'warning';

    this.healthMetrics.set('errors', {
      name: 'Error Rate',
      value: errorRate,
      status,
      lastChecked: new Date(),
      details: {
        totalErrors: errorCount,
        sessionDurationMinutes: Math.round(sessionDuration / 60000)
      }
    });
  }

  public getHealthStatus(): AppHealthStatus {
    const metrics = Array.from(this.healthMetrics.values());
    
    // Determine overall status
    let overall: 'healthy' | 'warning' | 'critical' = 'healthy';
    if (metrics.some(m => m.status === 'critical')) {
      overall = 'critical';
    } else if (metrics.some(m => m.status === 'warning')) {
      overall = 'warning';
    }

    return {
      overall,
      metrics,
      timestamp: new Date()
    };
  }

  public subscribe(observer: (status: AppHealthStatus) => void) {
    this.observers.push(observer);
    return () => {
      const index = this.observers.indexOf(observer);
      if (index > -1) {
        this.observers.splice(index, 1);
      }
    };
  }

  private notifyObservers() {
    const status = this.getHealthStatus();
    this.observers.forEach(observer => {
      try {
        observer(status);
      } catch (error) {
        console.error('Error notifying health status observer:', error);
      }
    });
  }

  public async generateHealthReport() {
    const status = this.getHealthStatus();
    const report = {
      ...status,
      analyticsMetrics: optimizedAnalyticsService.getPerformanceMetrics(),
      userMetrics: optimizedAnalyticsService.getUserMetrics(),
      engagementMetrics: optimizedAnalyticsService.getEngagementMetrics()
    };

    // Track health report generation
    optimizedAnalyticsService.trackEvent({
      event: 'health_report_generated',
      category: 'System',
      action: 'generate_report',
      label: status.overall,
      customDimensions: {
        overall_status: status.overall,
        metrics_count: status.metrics.length.toString(),
        critical_count: status.metrics.filter(m => m.status === 'critical').length.toString(),
        warning_count: status.metrics.filter(m => m.status === 'warning').length.toString()
      }
    });

    return report;
  }

  public destroy() {
    if (this.checkInterval) {
      clearInterval(this.checkInterval);
      this.checkInterval = null;
    }
    this.observers.length = 0;
    this.healthMetrics.clear();
  }
}

export const appHealthService = new AppHealthService();
