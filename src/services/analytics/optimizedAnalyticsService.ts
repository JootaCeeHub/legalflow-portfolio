
import { EventTracker } from './eventTracker';
import { PerformanceTracker } from './performanceTracker';
import { UserBehaviorTracker } from './userBehaviorTracker';
import { AnalyticsEvent, UserMetrics, PerformanceMetrics } from './types';
import { errorHandler } from '@/utils/errorHandler';

export class OptimizedAnalyticsService {
  private eventTracker: EventTracker;
  private performanceTracker: PerformanceTracker;
  private userBehaviorTracker: UserBehaviorTracker;
  private isInitialized = false;
  private initializationPromise: Promise<void>;

  constructor() {
    this.eventTracker = new EventTracker();
    this.performanceTracker = new PerformanceTracker(this.eventTracker);
    this.userBehaviorTracker = new UserBehaviorTracker(this.eventTracker);
    
    this.initializationPromise = this.initialize();
  }

  private async initialize(): Promise<void> {
    try {
      await this.initializeGoogleAnalytics();
      await this.initializeHotjar();
      this.isInitialized = true;
      console.log('Optimized Analytics Service initialized successfully');
    } catch (error) {
      errorHandler.handleError(error as Error, 'high', {
        context: 'OptimizedAnalyticsService.initialize'
      });
    }
  }

  private async initializeGoogleAnalytics(): Promise<void> {
    const trackingId = 'G-XXXXXXXXXX'; // Reemplazar con ID real
    
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${trackingId}`;
      script.onload = () => {
        try {
          (window as any).dataLayer = (window as any).dataLayer || [];
          const gtag = (...args: any[]) => {
            (window as any).dataLayer.push(args);
          };
          (window as any).gtag = gtag;

          gtag('js', new Date());
          gtag('config', trackingId, {
            send_page_view: false, // Manejamos las page views manualmente
            custom_map: {
              'custom_session_id': 'session_id',
              'custom_user_type': 'user_type'
            }
          });
          
          resolve();
        } catch (error) {
          reject(error);
        }
      };
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  private async initializeHotjar(): Promise<void> {
    const hotjarId = '1234567'; // Reemplazar con ID real
    
    return new Promise((resolve) => {
      (function(h: any, o: any, t: any, j: any, a?: any, r?: any) {
        h.hj = h.hj || function(...args: any[]) { 
          (h.hj.q = h.hj.q || []).push(args); 
        };
        h._hjSettings = { hjid: parseInt(hotjarId), hjsv: 6 };
        a = o.getElementsByTagName('head')[0];
        r = o.createElement('script'); 
        r.async = 1;
        r.src = t + h._hjSettings.hjid + j + h._hjSettings.hjsv;
        a.appendChild(r);
        resolve();
      })(window, document, 'https://static.hotjar.com/c/hotjar-', '.js?sv=');
    });
  }

  async trackEvent(event: AnalyticsEvent): Promise<void> {
    await this.initializationPromise;
    
    if (!this.isInitialized) {
      console.warn('Analytics not initialized yet');
      return;
    }

    try {
      this.eventTracker.trackEvent(event);
    } catch (error) {
      errorHandler.handleError(error as Error, 'medium', {
        context: 'OptimizedAnalyticsService.trackEvent',
        event: event.event
      });
    }
  }

  async trackPageView(path: string, title?: string): Promise<void> {
    await this.initializationPromise;
    
    await this.trackEvent({
      event: 'page_view',
      category: 'Navigation',
      action: 'page_view',
      label: path,
      customDimensions: {
        page_title: title || document.title,
        page_path: path
      }
    });

    // Actualizar GA4 page view
    if ((window as any).gtag) {
      (window as any).gtag('config', 'G-XXXXXXXXXX', {
        page_path: path,
        page_title: title
      });
    }
  }

  async trackConversion(type: string, value?: number, currency = 'EUR'): Promise<void> {
    await this.trackEvent({
      event: 'conversion',
      category: 'Conversions',
      action: type,
      value,
      customDimensions: {
        currency,
        conversion_type: type,
        conversion_value: value?.toString() || '0'
      }
    });

    // Enviar a GA4 como evento de conversión
    if ((window as any).gtag) {
      (window as any).gtag('event', 'purchase', {
        transaction_id: `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        value: value || 0,
        currency: currency,
        items: [{
          item_id: type,
          item_name: type,
          category: 'Legal Services',
          quantity: 1,
          price: value || 0
        }]
      });
    }
  }

  // Métodos específicos para eventos de la aplicación
  async trackContactFormSubmission(formData: any): Promise<void> {
    await this.trackEvent({
      event: 'contact_form_submit',
      category: 'Lead Generation',
      action: 'form_submission',
      label: 'contact_form',
      customDimensions: {
        form_type: 'contact',
        subject: formData.asunto || 'not_specified',
        has_phone: formData.telefono ? 'true' : 'false',
        message_length: formData.mensaje?.length.toString() || '0'
      }
    });
    
    await this.trackConversion('contact_form_lead', 1);
  }

  async trackServiceInquiry(serviceType: string): Promise<void> {
    await this.trackEvent({
      event: 'service_inquiry',
      category: 'Service Interest',
      action: 'inquiry',
      label: serviceType,
      customDimensions: {
        service_type: serviceType,
        inquiry_source: 'website'
      }
    });
  }

  async trackDocumentDownload(documentType: string, documentName?: string): Promise<void> {
    await this.trackEvent({
      event: 'document_download',
      category: 'Content Engagement',
      action: 'download',
      label: documentType,
      customDimensions: {
        document_type: documentType,
        document_name: documentName || 'unnamed',
        download_source: 'website'
      }
    });
  }

  async trackError(error: Error, context?: string): Promise<void> {
    await this.trackEvent({
      event: 'javascript_error',
      category: 'Error',
      action: 'runtime_error',
      label: error.message,
      customDimensions: {
        error_name: error.name,
        error_stack: error.stack?.substring(0, 500) || '',
        error_context: context || 'unknown',
        url: window.location.href
      }
    });
  }

  // Métodos de utilidad
  measureOperation<T>(name: string, operation: () => T): T {
    return this.performanceTracker.measureOperation(name, operation);
  }

  async measureAsyncOperation<T>(name: string, operation: () => Promise<T>): Promise<T> {
    return this.performanceTracker.measureAsyncOperation(name, operation);
  }

  getUserMetrics(): UserMetrics {
    return this.userBehaviorTracker.getUserMetrics();
  }

  getPerformanceMetrics(): PerformanceMetrics {
    return this.performanceTracker.getMetrics();
  }

  getEngagementMetrics() {
    return this.userBehaviorTracker.getEngagementMetrics();
  }

  // Métodos de gestión
  getStoredEvents(): AnalyticsEvent[] {
    return this.eventTracker.getStoredEvents();
  }

  clearEvents(): void {
    this.eventTracker.clearEvents();
  }

  // Generar reporte de analytics
  generateReport() {
    return {
      userMetrics: this.getUserMetrics(),
      performanceMetrics: this.getPerformanceMetrics(),
      engagementMetrics: this.getEngagementMetrics(),
      events: this.getStoredEvents().slice(-100), // Últimos 100 eventos
      timestamp: new Date().toISOString()
    };
  }

  // Cleanup
  destroy(): void {
    this.eventTracker.destroy();
  }
}

// Instancia singleton
export const optimizedAnalyticsService = new OptimizedAnalyticsService();
