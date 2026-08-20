
import { PerformanceMetrics } from './types';
import { EventTracker } from './eventTracker';
import { errorHandler } from '@/utils/errorHandler';

export class PerformanceTracker {
  private eventTracker: EventTracker;
  private performanceObserver?: PerformanceObserver;
  private metrics: Partial<PerformanceMetrics> = {};

  constructor(eventTracker: EventTracker) {
    this.eventTracker = eventTracker;
    this.initializeTracking();
  }

  private initializeTracking(): void {
    this.trackNavigationTiming();
    this.trackCoreWebVitals();
    this.trackResourceTiming();
    this.trackUserTiming();
  }

  private trackNavigationTiming(): void {
    window.addEventListener('load', () => {
      try {
        const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
        if (navigation) {
          this.metrics.pageLoadTime = navigation.loadEventEnd - navigation.loadEventStart;
          this.metrics.domContentLoaded = navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart;
          
          this.reportPerformanceMetric('page_load_time', this.metrics.pageLoadTime);
          this.reportPerformanceMetric('dom_content_loaded', this.metrics.domContentLoaded);
        }
      } catch (error) {
        errorHandler.handleError(error as Error, 'low', {
          context: 'PerformanceTracker.trackNavigationTiming'
        });
      }
    });
  }

  private trackCoreWebVitals(): void {
    if (!window.PerformanceObserver) return;

    try {
      // Largest Contentful Paint
      const lcpObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        const lastEntry = entries[entries.length - 1];
        this.metrics.largestContentfulPaint = lastEntry.startTime;
        this.reportPerformanceMetric('largest_contentful_paint', lastEntry.startTime);
      });
      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

      // First Input Delay
      const fidObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        entries.forEach(entry => {
          const fid = (entry as any).processingStart - entry.startTime;
          this.metrics.firstInputDelay = fid;
          this.reportPerformanceMetric('first_input_delay', fid);
        });
      });
      fidObserver.observe({ entryTypes: ['first-input'] });

      // Cumulative Layout Shift
      let clsScore = 0;
      const clsObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        entries.forEach(entry => {
          if (!(entry as any).hadRecentInput) {
            clsScore += (entry as any).value;
          }
        });
        this.metrics.cumulativeLayoutShift = clsScore;
        this.reportPerformanceMetric('cumulative_layout_shift', clsScore);
      });
      clsObserver.observe({ entryTypes: ['layout-shift'] });

      // First Contentful Paint
      const fcpObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        entries.forEach(entry => {
          if (entry.name === 'first-contentful-paint') {
            this.metrics.firstContentfulPaint = entry.startTime;
            this.reportPerformanceMetric('first_contentful_paint', entry.startTime);
          }
        });
      });
      fcpObserver.observe({ entryTypes: ['paint'] });

    } catch (error) {
      errorHandler.handleError(error as Error, 'low', {
        context: 'PerformanceTracker.trackCoreWebVitals'
      });
    }
  }

  private trackResourceTiming(): void {
    // Monitorear recursos que tardan mucho en cargar
    const resourceObserver = new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries();
      entries.forEach(entry => {
        if (entry.duration > 1000) { // Recursos que tardan más de 1 segundo
          this.eventTracker.trackEvent({
            event: 'slow_resource',
            category: 'Performance',
            action: 'slow_load',
            label: entry.name,
            value: Math.round(entry.duration),
            customDimensions: {
              resource_type: (entry as any).initiatorType,
              transfer_size: (entry as any).transferSize?.toString() || '0',
              encoded_size: (entry as any).encodedBodySize?.toString() || '0'
            }
          });
        }
      });
    });

    try {
      resourceObserver.observe({ entryTypes: ['resource'] });
    } catch (error) {
      console.warn('Resource timing not supported');
    }
  }

  private trackUserTiming(): void {
    // Monitorear marcas de tiempo personalizadas
    const userTimingObserver = new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries();
      entries.forEach(entry => {
        this.eventTracker.trackEvent({
          event: 'user_timing',
          category: 'Performance',
          action: 'custom_timing',
          label: entry.name,
          value: Math.round(entry.duration || entry.startTime),
          customDimensions: {
            timing_type: entry.entryType,
            detail: (entry as any).detail ? JSON.stringify((entry as any).detail) : undefined
          }
        });
      });
    });

    try {
      userTimingObserver.observe({ entryTypes: ['measure', 'mark'] });
    } catch (error) {
      console.warn('User timing not supported');
    }
  }

  private reportPerformanceMetric(metric: string, value: number): void {
    if (value <= 0) return;

    this.eventTracker.trackEvent({
      event: 'performance_metric',
      category: 'Performance',
      action: metric,
      value: Math.round(value),
      customDimensions: {
        metric_type: metric,
        page_url: window.location.href,
        connection_type: this.getConnectionType(),
        memory_usage: this.getMemoryUsage()
      }
    });
  }

  private getConnectionType(): string {
    const connection = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;
    return connection ? connection.effectiveType || 'unknown' : 'unknown';
  }

  private getMemoryUsage(): string {
    const memory = (performance as any).memory;
    if (memory) {
      return JSON.stringify({
        used: Math.round(memory.usedJSHeapSize / 1024 / 1024),
        total: Math.round(memory.totalJSHeapSize / 1024 / 1024),
        limit: Math.round(memory.jsHeapSizeLimit / 1024 / 1024)
      });
    }
    return 'unknown';
  }

  getMetrics(): PerformanceMetrics {
    return {
      pageLoadTime: this.metrics.pageLoadTime || 0,
      domContentLoaded: this.metrics.domContentLoaded || 0,
      firstContentfulPaint: this.metrics.firstContentfulPaint || 0,
      largestContentfulPaint: this.metrics.largestContentfulPaint || 0,
      cumulativeLayoutShift: this.metrics.cumulativeLayoutShift || 0,
      firstInputDelay: this.metrics.firstInputDelay || 0
    };
  }

  // Método para medir operaciones personalizadas
  measureOperation<T>(name: string, operation: () => T): T {
    const startTime = performance.now();
    try {
      const result = operation();
      const duration = performance.now() - startTime;
      
      this.eventTracker.trackEvent({
        event: 'operation_timing',
        category: 'Performance',
        action: 'operation',
        label: name,
        value: Math.round(duration),
        customDimensions: {
          operation_name: name,
          success: 'true'
        }
      });
      
      return result;
    } catch (error) {
      const duration = performance.now() - startTime;
      
      this.eventTracker.trackEvent({
        event: 'operation_timing',
        category: 'Performance',
        action: 'operation',
        label: name,
        value: Math.round(duration),
        customDimensions: {
          operation_name: name,
          success: 'false',
          error: (error as Error).message
        }
      });
      
      throw error;
    }
  }

  // Método para medir operaciones asíncronas
  async measureAsyncOperation<T>(name: string, operation: () => Promise<T>): Promise<T> {
    const startTime = performance.now();
    try {
      const result = await operation();
      const duration = performance.now() - startTime;
      
      this.eventTracker.trackEvent({
        event: 'async_operation_timing',
        category: 'Performance',
        action: 'async_operation',
        label: name,
        value: Math.round(duration),
        customDimensions: {
          operation_name: name,
          success: 'true'
        }
      });
      
      return result;
    } catch (error) {
      const duration = performance.now() - startTime;
      
      this.eventTracker.trackEvent({
        event: 'async_operation_timing',
        category: 'Performance',
        action: 'async_operation',
        label: name,
        value: Math.round(duration),
        customDimensions: {
          operation_name: name,
          success: 'false',
          error: (error as Error).message
        }
      });
      
      throw error;
    }
  }
}
