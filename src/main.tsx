
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import App from './App.tsx';
import './index.css';
import { ThemeProvider } from './contexts/ThemeContext';
import { I18nProvider } from './contexts/I18nContext';

createRoot(document.getElementById("root")!).render(
  <HelmetProvider>
    <ThemeProvider>
      <I18nProvider>
        <App />
      </I18nProvider>
    </ThemeProvider>
  </HelmetProvider>
);

// Registrar el Service Worker para soporte PWA mejorado
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('Service Worker registrado correctamente:', registration);
        
        // Check for updates
        registration.addEventListener('updatefound', () => {
          const newWorker = registration.installing;
          if (newWorker) {
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                // New version available
                if (confirm('Nueva versión disponible. ¿Desea actualizar?')) {
                  window.location.reload();
                }
              }
            });
          }
        });
      })
      .catch(error => {
        console.log('Error al registrar el Service Worker:', error);
      });
  });
}

// Initialize optimized analytics and audit logging
import { optimizedAnalyticsService } from './services/analytics/optimizedAnalyticsService';
import { auditLogService } from './services/auditLog/auditLogService';

// Track initial page load
optimizedAnalyticsService.trackPageView(window.location.pathname, document.title);

// Log system startup
auditLogService.logSystemEvent('system_startup', {
  timestamp: new Date().toISOString(),
  userAgent: navigator.userAgent,
  url: window.location.href
});

// Track performance metrics
window.addEventListener('load', () => {
  // Track page load performance
  const perfData = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
  if (perfData) {
    const loadTime = perfData.loadEventEnd - perfData.loadEventStart;
    const domTime = perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart;
    
    optimizedAnalyticsService.trackEvent({
      event: 'page_load_performance',
      category: 'Performance',
      action: 'load_time',
      value: Math.round(loadTime),
      customDimensions: {
        dom_time: Math.round(domTime).toString(),
        navigation_type: perfData.type.toString()
      }
    });
  }
});

// Enhanced error tracking
window.addEventListener('error', (event) => {
  const error = event.error || new Error(event.message);
  
  optimizedAnalyticsService.trackError(error, 'global_error_handler');
  
  auditLogService.logSystemEvent('javascript_error', {
    message: event.message,
    filename: event.filename,
    lineno: event.lineno,
    colno: event.colno,
    stack: error.stack
  }, 'high');
});

// Unhandled promise rejections
window.addEventListener('unhandledrejection', (event) => {
  const error = event.reason instanceof Error ? event.reason : new Error(String(event.reason));
  
  optimizedAnalyticsService.trackError(error, 'unhandled_promise_rejection');
  
  auditLogService.logSystemEvent('unhandled_promise_rejection', {
    reason: String(event.reason),
    stack: error.stack
  }, 'high');
});

// Performance monitoring for large operations
const originalFetch = window.fetch;
window.fetch = async function(...args) {
  const start = performance.now();
  const url = args[0] instanceof Request ? args[0].url : args[0];
  
  try {
    const response = await originalFetch.apply(this, args);
    const duration = performance.now() - start;
    
    // Track slow API calls
    if (duration > 2000) {
      optimizedAnalyticsService.trackEvent({
        event: 'slow_api_call',
        category: 'Performance',
        action: 'api_call',
        label: url.toString(),
        value: Math.round(duration),
        customDimensions: {
          status: response.status.toString(),
          method: args[1]?.method || 'GET'
        }
      });
    }
    
    return response;
  } catch (error) {
    const duration = performance.now() - start;
    
    optimizedAnalyticsService.trackEvent({
      event: 'api_call_error',
      category: 'Error',
      action: 'api_error',
      label: url.toString(),
      value: Math.round(duration),
      customDimensions: {
        error: (error as Error).message,
        method: args[1]?.method || 'GET'
      }
    });
    
    auditLogService.logSystemEvent('api_call_error', {
      url: url.toString(),
      error: (error as Error).message,
      duration: Math.round(duration)
    }, 'medium');
    
    throw error;
  }
};

// Memory monitoring
setInterval(() => {
  if ((performance as any).memory) {
    const memory = (performance as any).memory;
    const usedMB = Math.round(memory.usedJSHeapSize / 1024 / 1024);
    const totalMB = Math.round(memory.totalJSHeapSize / 1024 / 1024);
    const limitMB = Math.round(memory.jsHeapSizeLimit / 1024 / 1024);
    
    // Alert if memory usage is high
    if (usedMB > 100 || (usedMB / limitMB) > 0.8) {
      optimizedAnalyticsService.trackEvent({
        event: 'high_memory_usage',
        category: 'Performance',
        action: 'memory_warning',
        value: usedMB,
        customDimensions: {
          used_mb: usedMB.toString(),
          total_mb: totalMB.toString(),
          limit_mb: limitMB.toString(),
          usage_percent: Math.round((usedMB / limitMB) * 100).toString()
        }
      });
    }
  }
}, 60000); // Check every minute

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
  auditLogService.logSystemEvent('page_unload', {
    url: window.location.href,
    duration: Date.now() - performance.timeOrigin
  });
});
