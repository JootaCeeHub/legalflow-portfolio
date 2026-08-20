interface AdvancedAnalyticsEvent {
  event: string;
  category: string;
  action: string;
  label?: string;
  value?: number;
  customDimensions?: Record<string, string | number>;
  userId?: string;
  sessionId?: string;
}

interface UserMetrics {
  userId: string;
  sessionId: string;
  pageViews: number;
  timeOnSite: number;
  bounceRate: number;
  conversionEvents: string[];
  deviceInfo: {
    userAgent: string;
    screenResolution: string;
    viewport: string;
    deviceType: 'mobile' | 'tablet' | 'desktop';
  };
  locationInfo?: {
    country?: string;
    city?: string;
    timezone: string;
  };
}

interface ConversionFunnel {
  step: string;
  completionRate: number;
  dropOffRate: number;
  averageTime: number;
  userCount: number;
}

interface PerformanceMetrics {
  pageLoadTime: number;
  domContentLoaded: number;
  firstContentfulPaint: number;
  largestContentfulPaint: number;
  cumulativeLayoutShift: number;
  firstInputDelay: number;
}

class AdvancedAnalyticsService {
  private gaTrackingId: string;
  private hotjarId: string;
  private isInitialized: boolean = false;
  private sessionId: string;
  private userId: string;
  private sessionStartTime: number;
  private pageStartTime: number;
  private conversionFunnels: Map<string, ConversionFunnel[]> = new Map();
  private performanceObserver?: PerformanceObserver;

  constructor() {
    this.gaTrackingId = 'G-XXXXXXXXXX'; // Replace with actual Google Analytics ID
    this.hotjarId = '1234567'; // Replace with actual Hotjar ID
    this.sessionId = this.generateSessionId();
    this.userId = this.getUserId();
    this.sessionStartTime = Date.now();
    this.pageStartTime = Date.now();
    
    this.initializeAnalytics();
    this.setupPerformanceTracking();
    this.setupUserBehaviorTracking();
  }

  private generateSessionId(): string {
    return 'sess_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  private getUserId(): string {
    let userId = localStorage.getItem('legalflow_user_id');
    if (!userId) {
      userId = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('legalflow_user_id', userId);
    }
    return userId;
  }

  private async initializeAnalytics() {
    if (typeof window === 'undefined') return;

    try {
      // Initialize Google Analytics 4
      await this.initializeGA4();
      
      // Initialize Hotjar
      await this.initializeHotjar();
      
      // Initialize custom tracking
      this.initializeCustomTracking();
      
      this.isInitialized = true;
      console.log('Advanced Analytics initialized successfully');
    } catch (error) {
      console.error('Failed to initialize analytics:', error);
    }
  }

  private async initializeGA4() {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${this.gaTrackingId}`;
    document.head.appendChild(script);

    return new Promise<void>((resolve) => {
      script.onload = () => {
        (window as any).dataLayer = (window as any).dataLayer || [];
        function gtag(...args: any[]) {
          (window as any).dataLayer.push(args);
        }
        (window as any).gtag = gtag;

        gtag('js', new Date());
        gtag('config', this.gaTrackingId, {
          custom_map: {
            'custom_session_id': 'session_id',
            'custom_user_type': 'user_type',
            'custom_page_category': 'page_category'
          }
        });

        // Set user properties
        gtag('config', this.gaTrackingId, {
          user_id: this.userId,
          custom_parameter: {
            session_id: this.sessionId
          }
        });

        resolve();
      };
    });
  }

  private async initializeHotjar() {
    // Hotjar tracking code
    (function(h: any, o: any, t: any, j: any, a?: any, r?: any) {
      h.hj = h.hj || function(...args: any[]) { (h.hj.q = h.hj.q || []).push(args); };
      h._hjSettings = { hjid: parseInt(this.hotjarId), hjsv: 6 };
      a = o.getElementsByTagName('head')[0];
      r = o.createElement('script'); r.async = 1;
      r.src = t + h._hjSettings.hjid + j + h._hjSettings.hjsv;
      a.appendChild(r);
    }).call(this, window, document, 'https://static.hotjar.com/c/hotjar-', '.js?sv=');
  }

  private initializeCustomTracking() {
    // Track page visibility changes
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.trackEvent({
          event: 'page_hidden',
          category: 'Engagement',
          action: 'page_visibility',
          label: window.location.pathname,
          value: Date.now() - this.pageStartTime
        });
      } else {
        this.pageStartTime = Date.now();
        this.trackEvent({
          event: 'page_visible',
          category: 'Engagement',
          action: 'page_visibility',
          label: window.location.pathname
        });
      }
    });

    // Track scroll depth
    let maxScrollDepth = 0;
    window.addEventListener('scroll', this.throttle(() => {
      const scrollDepth = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
      if (scrollDepth > maxScrollDepth && scrollDepth % 25 === 0) {
        maxScrollDepth = scrollDepth;
        this.trackEvent({
          event: 'scroll_depth',
          category: 'Engagement',
          action: 'scroll',
          label: window.location.pathname,
          value: scrollDepth
        });
      }
    }, 1000));

    // Track clicks
    document.addEventListener('click', (event) => {
      const target = event.target as HTMLElement;
      const tagName = target.tagName.toLowerCase();
      const className = target.className;
      const id = target.id;
      
      this.trackEvent({
        event: 'element_click',
        category: 'Interaction',
        action: 'click',
        label: `${tagName}${id ? '#' + id : ''}${className ? '.' + className.split(' ').join('.') : ''}`,
        customDimensions: {
          element_type: tagName,
          element_text: target.textContent?.slice(0, 100) || ''
        }
      });
    });
  }

  private setupPerformanceTracking() {
    if (typeof window === 'undefined' || !window.PerformanceObserver) return;

    // Track Core Web Vitals
    this.performanceObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.entryType === 'navigation') {
          const navEntry = entry as PerformanceNavigationTiming;
          this.trackPerformanceMetrics({
            pageLoadTime: navEntry.loadEventEnd - navEntry.loadEventStart,
            domContentLoaded: navEntry.domContentLoadedEventEnd - navEntry.domContentLoadedEventStart,
            firstContentfulPaint: 0, // Will be set by paint observer
            largestContentfulPaint: 0, // Will be set by LCP observer
            cumulativeLayoutShift: 0, // Will be set by layout-shift observer
            firstInputDelay: 0 // Will be set by first-input observer
          });
        }
      }
    });

    try {
      this.performanceObserver.observe({ entryTypes: ['navigation', 'paint', 'largest-contentful-paint', 'layout-shift', 'first-input'] });
    } catch (error) {
      console.warn('Performance Observer not fully supported:', error);
    }
  }

  private setupUserBehaviorTracking() {
    // Track form interactions
    document.addEventListener('focus', (event) => {
      const target = event.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT') {
        this.trackEvent({
          event: 'form_field_focus',
          category: 'Forms',
          action: 'field_interaction',
          label: target.getAttribute('name') || target.id || 'unnamed_field'
        });
      }
    }, true);

    // Track form submissions
    document.addEventListener('submit', (event) => {
      const form = event.target as HTMLFormElement;
      this.trackEvent({
        event: 'form_submit',
        category: 'Forms',
        action: 'submit',
        label: form.id || form.className || 'unnamed_form'
      });
    });
  }

  trackEvent(eventData: AdvancedAnalyticsEvent) {
    if (!this.isInitialized) {
      console.warn('Analytics not initialized yet');
      return;
    }

    // Enhanced event data
    const enhancedEvent = {
      ...eventData,
      userId: eventData.userId || this.userId,
      sessionId: eventData.sessionId || this.sessionId,
      timestamp: Date.now(),
      url: window.location.href,
      referrer: document.referrer,
      userAgent: navigator.userAgent,
      customDimensions: {
        ...eventData.customDimensions,
        session_duration: Date.now() - this.sessionStartTime,
        page_load_time: Date.now() - this.pageStartTime
      }
    };

    // Send to Google Analytics
    if ((window as any).gtag) {
      (window as any).gtag('event', eventData.action, {
        event_category: eventData.category,
        event_label: eventData.label,
        value: eventData.value,
        custom_parameter: enhancedEvent.customDimensions
      });
    }

    // Send to Hotjar
    if ((window as any).hj) {
      (window as any).hj('event', eventData.event);
    }

    // Store for custom analytics
    this.storeCustomEvent(enhancedEvent);

    console.log('Analytics Event:', enhancedEvent);
  }

  trackPageView(page: string, title?: string, category?: string) {
    this.pageStartTime = Date.now();
    
    const pageViewData = {
      event: 'page_view',
      category: 'Navigation',
      action: 'page_view',
      label: page,
      customDimensions: {
        page_title: title || document.title,
        page_category: category || 'general',
        previous_page: document.referrer
      }
    };

    this.trackEvent(pageViewData);

    // Update GA4 page view
    if ((window as any).gtag) {
      (window as any).gtag('config', this.gaTrackingId, {
        page_path: page,
        page_title: title
      });
    }
  }

  trackConversion(conversionType: string, value?: number, currency = 'EUR') {
    this.trackEvent({
      event: 'conversion',
      category: 'Conversions',
      action: conversionType,
      value,
      customDimensions: {
        currency,
        conversion_value: value?.toString() || '0'
      }
    });

    // Track as GA4 conversion
    if ((window as any).gtag) {
      (window as any).gtag('event', 'purchase', {
        transaction_id: this.sessionId + '_' + Date.now(),
        value: value || 0,
        currency: currency,
        items: [{
          item_id: conversionType,
          item_name: conversionType,
          category: 'Legal Services',
          quantity: 1,
          price: value || 0
        }]
      });
    }
  }

  trackUserFlow(stepName: string, funnelName = 'default') {
    const funnel = this.conversionFunnels.get(funnelName) || [];
    const existingStep = funnel.find(step => step.step === stepName);
    
    if (existingStep) {
      existingStep.userCount++;
    } else {
      funnel.push({
        step: stepName,
        completionRate: 0,
        dropOffRate: 0,
        averageTime: 0,
        userCount: 1
      });
    }
    
    this.conversionFunnels.set(funnelName, funnel);
    
    this.trackEvent({
      event: 'funnel_step',
      category: 'User Flow',
      action: 'step_completion',
      label: `${funnelName}:${stepName}`
    });
  }

  trackPerformanceMetrics(metrics: PerformanceMetrics) {
    Object.entries(metrics).forEach(([key, value]) => {
      if (value > 0) {
        this.trackEvent({
          event: 'performance_metric',
          category: 'Performance',
          action: key,
          value: Math.round(value),
          customDimensions: {
            metric_type: key,
            page_url: window.location.href
          }
        });
      }
    });
  }

  getUserMetrics(): UserMetrics {
    return {
      userId: this.userId,
      sessionId: this.sessionId,
      pageViews: this.getStoredPageViews(),
      timeOnSite: Date.now() - this.sessionStartTime,
      bounceRate: this.calculateBounceRate(),
      conversionEvents: this.getConversionEvents(),
      deviceInfo: {
        userAgent: navigator.userAgent,
        screenResolution: `${screen.width}x${screen.height}`,
        viewport: `${window.innerWidth}x${window.innerHeight}`,
        deviceType: this.getDeviceType()
      },
      locationInfo: {
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
      }
    };
  }

  private storeCustomEvent(event: any) {
    try {
      const events = this.getStoredEvents();
      events.push(event);
      
      // Keep only last 1000 events
      if (events.length > 1000) {
        events.splice(0, events.length - 1000);
      }
      
      localStorage.setItem('legalflow_analytics_events', JSON.stringify(events));
    } catch (error) {
      console.warn('Failed to store analytics event:', error);
    }
  }

  private getStoredEvents(): any[] {
    try {
      const stored = localStorage.getItem('legalflow_analytics_events');
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      return [];
    }
  }

  private getStoredPageViews(): number {
    const events = this.getStoredEvents();
    return events.filter(event => event.event === 'page_view').length;
  }

  private calculateBounceRate(): number {
    const events = this.getStoredEvents();
    const sessionEvents = events.filter(event => event.sessionId === this.sessionId);
    const pageViews = sessionEvents.filter(event => event.event === 'page_view');
    
    return pageViews.length <= 1 ? 1 : 0;
  }

  private getConversionEvents(): string[] {
    const events = this.getStoredEvents();
    return events
      .filter(event => event.category === 'Conversions')
      .map(event => event.action);
  }

  private getDeviceType(): 'mobile' | 'tablet' | 'desktop' {
    const width = window.innerWidth;
    if (width < 768) return 'mobile';
    if (width < 1024) return 'tablet';
    return 'desktop';
  }

  private throttle(func: Function, limit: number) {
    let inThrottle: boolean;
    return function(this: any, ...args: any[]) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }

  // Public methods for specific tracking
  trackContactFormSubmission(formData: any) {
    this.trackEvent({
      event: 'contact_form_submit',
      category: 'Lead Generation',
      action: 'form_submission',
      label: 'contact_form',
      customDimensions: {
        form_type: 'contact',
        subject: formData.asunto || 'not_specified'
      }
    });
    
    this.trackConversion('contact_form_lead', 1);
  }

  trackServiceInquiry(serviceType: string) {
    this.trackEvent({
      event: 'service_inquiry',
      category: 'Service Interest',
      action: 'inquiry',
      label: serviceType
    });
    
    this.trackUserFlow('service_inquiry', 'conversion_funnel');
  }

  trackDocumentDownload(documentType: string) {
    this.trackEvent({
      event: 'document_download',
      category: 'Content Engagement',
      action: 'download',
      label: documentType
    });
  }

  trackChatInitiation() {
    this.trackEvent({
      event: 'chat_initiated',
      category: 'Customer Support',
      action: 'chat_start',
      label: 'live_chat'
    });
    
    this.trackUserFlow('chat_initiated', 'support_funnel');
  }

  // Method to get analytics dashboard data
  getAnalyticsDashboard() {
    const events = this.getStoredEvents();
    const userMetrics = this.getUserMetrics();
    
    return {
      userMetrics,
      eventSummary: this.summarizeEvents(events),
      conversionFunnels: Object.fromEntries(this.conversionFunnels),
      topPages: this.getTopPages(events),
      deviceBreakdown: this.getDeviceBreakdown(events),
      trafficSources: this.getTrafficSources(events)
    };
  }

  private summarizeEvents(events: any[]) {
    const summary: Record<string, number> = {};
    events.forEach(event => {
      const key = `${event.category}:${event.action}`;
      summary[key] = (summary[key] || 0) + 1;
    });
    return summary;
  }

  private getTopPages(events: any[]) {
    const pageViews: Record<string, number> = {};
    events
      .filter(event => event.event === 'page_view')
      .forEach(event => {
        pageViews[event.label] = (pageViews[event.label] || 0) + 1;
      });
    
    return Object.entries(pageViews)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 10);
  }

  private getDeviceBreakdown(events: any[]) {
    const devices: Record<string, number> = {};
    events.forEach(event => {
      if (event.customDimensions?.device_type) {
        const device = event.customDimensions.device_type;
        devices[device] = (devices[device] || 0) + 1;
      }
    });
    return devices;
  }

  private getTrafficSources(events: any[]) {
    const sources: Record<string, number> = {};
    events
      .filter(event => event.referrer)
      .forEach(event => {
        try {
          const domain = new URL(event.referrer).hostname;
          sources[domain] = (sources[domain] || 0) + 1;
        } catch (error) {
          sources['direct'] = (sources['direct'] || 0) + 1;
        }
      });
    return sources;
  }
}

export const advancedAnalyticsService = new AdvancedAnalyticsService();
