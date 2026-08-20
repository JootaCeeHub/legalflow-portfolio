interface Metric {
  name: string;
  value: number;
  timestamp: number;
  tags?: Record<string, string>;
}

interface PerformanceMetric {
  name: string;
  duration: number;
  timestamp: number;
  metadata?: any;
}

class MetricsCollector {
  private metrics: Metric[] = [];
  private performanceMetrics: PerformanceMetric[] = [];
  private maxMetrics = 1000;

  // Track custom metrics
  trackMetric(name: string, value: number, tags?: Record<string, string>): void {
    this.metrics.push({
      name,
      value,
      timestamp: Date.now(),
      tags
    });

    // Keep only recent metrics
    if (this.metrics.length > this.maxMetrics) {
      this.metrics = this.metrics.slice(-this.maxMetrics);
    }
  }

  // Track performance metrics
  trackPerformance(name: string, startTime: number, metadata?: any): void {
    const duration = Date.now() - startTime;
    
    this.performanceMetrics.push({
      name,
      duration,
      timestamp: Date.now(),
      metadata
    });

    // Keep only recent metrics
    if (this.performanceMetrics.length > this.maxMetrics) {
      this.performanceMetrics = this.performanceMetrics.slice(-this.maxMetrics);
    }
  }

  // Track user interactions
  trackUserAction(action: string, context?: string): void {
    this.trackMetric('user_action', 1, {
      action,
      context: context || 'unknown'
    });
  }

  // Track errors
  trackError(error: string, context?: string): void {
    this.trackMetric('error', 1, {
      error,
      context: context || 'unknown'
    });
  }

  // Track page views
  trackPageView(path: string): void {
    this.trackMetric('page_view', 1, {
      path
    });
  }

  // Get metrics summary
  getMetricsSummary(timeRange?: number): any {
    const now = Date.now();
    const cutoff = timeRange ? now - timeRange : 0;

    const recentMetrics = this.metrics.filter(m => m.timestamp > cutoff);
    const recentPerformance = this.performanceMetrics.filter(m => m.timestamp > cutoff);

    // Group metrics by name
    const metricGroups = recentMetrics.reduce((acc, metric) => {
      if (!acc[metric.name]) {
        acc[metric.name] = [];
      }
      acc[metric.name].push(metric.value);
      return acc;
    }, {} as Record<string, number[]>);

    // Calculate statistics
    const metricStats = Object.entries(metricGroups).map(([name, values]) => ({
      name,
      count: values.length,
      sum: values.reduce((a, b) => a + b, 0),
      avg: values.reduce((a, b) => a + b, 0) / values.length,
      min: Math.min(...values),
      max: Math.max(...values)
    }));

    // Performance statistics
    const performanceStats = recentPerformance.reduce((acc, perf) => {
      if (!acc[perf.name]) {
        acc[perf.name] = [];
      }
      acc[perf.name].push(perf.duration);
      return acc;
    }, {} as Record<string, number[]>);

    const performanceSummary = Object.entries(performanceStats).map(([name, durations]) => ({
      name,
      count: durations.length,
      avgDuration: durations.reduce((a, b) => a + b, 0) / durations.length,
      minDuration: Math.min(...durations),
      maxDuration: Math.max(...durations)
    }));

    return {
      totalMetrics: recentMetrics.length,
      totalPerformanceMetrics: recentPerformance.length,
      metricStats,
      performanceSummary,
      timeRange: timeRange || 'all-time'
    };
  }

  // Clear old metrics
  cleanup(maxAge: number = 24 * 60 * 60 * 1000): void {
    const cutoff = Date.now() - maxAge;
    
    this.metrics = this.metrics.filter(m => m.timestamp > cutoff);
    this.performanceMetrics = this.performanceMetrics.filter(m => m.timestamp > cutoff);
  }

  // Export metrics (for external monitoring systems)
  exportMetrics(): { metrics: Metric[], performanceMetrics: PerformanceMetric[] } {
    return {
      metrics: [...this.metrics],
      performanceMetrics: [...this.performanceMetrics]
    };
  }
}

export const metricsCollector = new MetricsCollector();

// Helper function to measure performance
export const measurePerformance = async <T>(
  name: string,
  fn: () => Promise<T> | T,
  metadata?: any
): Promise<T> => {
  const startTime = Date.now();
  
  try {
    const result = await fn();
    metricsCollector.trackPerformance(name, startTime, metadata);
    return result;
  } catch (error) {
    metricsCollector.trackPerformance(name, startTime, { ...metadata, error: true });
    metricsCollector.trackError(error instanceof Error ? error.message : 'Unknown error', name);
    throw error;
  }
};

// Auto cleanup every hour
setInterval(() => {
  metricsCollector.cleanup();
}, 60 * 60 * 1000);
