
import { EventTracker } from './eventTracker';
import { UserMetrics, DeviceInfo } from './types';
import { errorHandler } from '@/utils/errorHandler';

export class UserBehaviorTracker {
  private eventTracker: EventTracker;
  private sessionStartTime: number;
  private lastActivity: number;
  private scrollDepth: number = 0;
  private maxScrollDepth: number = 0;
  private clickHeatmap: Map<string, number> = new Map();
  private formInteractions: Map<string, number> = new Map();
  private pageEngagement: Map<string, number> = new Map();

  constructor(eventTracker: EventTracker) {
    this.eventTracker = eventTracker;
    this.sessionStartTime = Date.now();
    this.lastActivity = Date.now();
    this.initializeTracking();
  }

  private initializeTracking(): void {
    this.trackScrollBehavior();
    this.trackClickBehavior();
    this.trackFormInteractions();
    this.trackPageEngagement();
    this.trackNavigationPatterns();
    this.trackDeviceInteractions();
  }

  private trackScrollBehavior(): void {
    let scrollTimer: NodeJS.Timeout;
    
    window.addEventListener('scroll', () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        this.updateScrollDepth();
        this.updateActivity();
      }, 100);
    });
  }

  private updateScrollDepth(): void {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
    this.scrollDepth = Math.round((scrollTop / documentHeight) * 100);
    
    // Trackear hitos de scroll
    const milestones = [25, 50, 75, 90, 100];
    milestones.forEach(milestone => {
      if (this.scrollDepth >= milestone && this.maxScrollDepth < milestone) {
        this.maxScrollDepth = milestone;
        this.eventTracker.trackEvent({
          event: 'scroll_milestone',
          category: 'Engagement',
          action: 'scroll_depth',
          label: `${milestone}%`,
          value: milestone,
          customDimensions: {
            page_path: window.location.pathname,
            scroll_depth: this.scrollDepth.toString(),
            time_to_milestone: (Date.now() - this.sessionStartTime).toString()
          }
        });
      }
    });
  }

  private trackClickBehavior(): void {
    document.addEventListener('click', (event) => {
      try {
        const target = event.target as HTMLElement;
        const selector = this.getElementSelector(target);
        const clickCount = this.clickHeatmap.get(selector) || 0;
        this.clickHeatmap.set(selector, clickCount + 1);
        
        this.eventTracker.trackEvent({
          event: 'element_click',
          category: 'Interaction',
          action: 'click',
          label: selector,
          customDimensions: {
            element_type: target.tagName.toLowerCase(),
            element_text: target.textContent?.slice(0, 100) || '',
            element_classes: target.className || '',
            element_id: target.id || '',
            click_count: clickCount.toString(),
            x_coordinate: event.clientX.toString(),
            y_coordinate: event.clientY.toString()
          }
        });
        
        this.updateActivity();
      } catch (error) {
        errorHandler.handleError(error as Error, 'low', {
          context: 'UserBehaviorTracker.trackClickBehavior'
        });
      }
    });
  }

  private trackFormInteractions(): void {
    // Focus en campos de formulario
    document.addEventListener('focus', (event) => {
      const target = event.target as HTMLElement;
      if (this.isFormField(target)) {
        const fieldName = this.getFieldName(target);
        const interactionCount = this.formInteractions.get(fieldName) || 0;
        this.formInteractions.set(fieldName, interactionCount + 1);
        
        this.eventTracker.trackEvent({
          event: 'form_field_focus',
          category: 'Forms',
          action: 'field_focus',
          label: fieldName,
          customDimensions: {
            field_type: target.getAttribute('type') || 'text',
            form_name: this.getFormName(target),
            interaction_count: interactionCount.toString()
          }
        });
        
        this.updateActivity();
      }
    }, true);

    // Cambios en campos de formulario
    document.addEventListener('input', (event) => {
      const target = event.target as HTMLElement;
      if (this.isFormField(target)) {
        const fieldName = this.getFieldName(target);
        
        this.eventTracker.trackEvent({
          event: 'form_field_input',
          category: 'Forms',
          action: 'field_input',
          label: fieldName,
          customDimensions: {
            field_type: target.getAttribute('type') || 'text',
            form_name: this.getFormName(target),
            input_length: (target as HTMLInputElement).value?.length.toString() || '0'
          }
        });
        
        this.updateActivity();
      }
    });

    // Envío de formularios
    document.addEventListener('submit', (event) => {
      const form = event.target as HTMLFormElement;
      const formName = this.getFormName(form);
      
      this.eventTracker.trackEvent({
        event: 'form_submit',
        category: 'Forms',
        action: 'submit',
        label: formName,
        customDimensions: {
          form_fields: this.getFormFields(form).join(','),
          form_completion_time: (Date.now() - this.sessionStartTime).toString()
        }
      });
      
      this.updateActivity();
    });
  }

  private trackPageEngagement(): void {
    // Tiempo en página
    let pageStartTime = Date.now();
    
    const trackPageTime = () => {
      const timeOnPage = Date.now() - pageStartTime;
      const currentPage = window.location.pathname;
      const currentTime = this.pageEngagement.get(currentPage) || 0;
      this.pageEngagement.set(currentPage, currentTime + timeOnPage);
      
      this.eventTracker.trackEvent({
        event: 'page_time',
        category: 'Engagement',
        action: 'time_on_page',
        label: currentPage,
        value: Math.round(timeOnPage / 1000), // en segundos
        customDimensions: {
          total_time: Math.round((currentTime + timeOnPage) / 1000).toString(),
          scroll_depth: this.scrollDepth.toString(),
          clicks: (this.clickHeatmap.get(currentPage) || 0).toString()
        }
      });
    };

    // Cambio de página
    window.addEventListener('beforeunload', trackPageTime);
    window.addEventListener('pagehide', trackPageTime);
    
    // Cambio de visibilidad
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        trackPageTime();
      } else {
        pageStartTime = Date.now();
      }
    });
  }

  private trackNavigationPatterns(): void {
    // Historial de navegación
    const navigationPath: string[] = [];
    
    const addToPath = (path: string) => {
      navigationPath.push(path);
      if (navigationPath.length > 10) {
        navigationPath.shift();
      }
      
      this.eventTracker.trackEvent({
        event: 'navigation_path',
        category: 'Navigation',
        action: 'path_update',
        label: path,
        customDimensions: {
          navigation_path: navigationPath.join(' -> '),
          path_length: navigationPath.length.toString(),
          previous_page: navigationPath[navigationPath.length - 2] || 'direct'
        }
      });
    };

    // Inicial
    addToPath(window.location.pathname);
    
    // Cambios en el historial
    window.addEventListener('popstate', () => {
      addToPath(window.location.pathname);
    });
  }

  private trackDeviceInteractions(): void {
    // Orientación del dispositivo
    window.addEventListener('orientationchange', () => {
      this.eventTracker.trackEvent({
        event: 'device_orientation_change',
        category: 'Device',
        action: 'orientation_change',
        label: screen.orientation?.type || 'unknown',
        customDimensions: {
          angle: screen.orientation?.angle?.toString() || '0',
          width: window.innerWidth.toString(),
          height: window.innerHeight.toString()
        }
      });
    });

    // Cambios en el tamaño de ventana
    let resizeTimer: NodeJS.Timeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        this.eventTracker.trackEvent({
          event: 'window_resize',
          category: 'Device',
          action: 'resize',
          label: `${window.innerWidth}x${window.innerHeight}`,
          customDimensions: {
            width: window.innerWidth.toString(),
            height: window.innerHeight.toString(),
            device_type: this.getDeviceType()
          }
        });
      }, 500);
    });
  }

  private updateActivity(): void {
    this.lastActivity = Date.now();
  }

  private getElementSelector(element: HTMLElement): string {
    if (element.id) {
      return `#${element.id}`;
    }
    
    if (element.className) {
      return `.${element.className.split(' ').join('.')}`;
    }
    
    return element.tagName.toLowerCase();
  }

  private isFormField(element: HTMLElement): boolean {
    return ['INPUT', 'TEXTAREA', 'SELECT'].includes(element.tagName);
  }

  private getFieldName(element: HTMLElement): string {
    return element.getAttribute('name') || 
           element.getAttribute('id') || 
           element.getAttribute('placeholder') || 
           'unnamed_field';
  }

  private getFormName(element: HTMLElement): string {
    const form = element.closest('form');
    return form?.getAttribute('name') || 
           form?.getAttribute('id') || 
           form?.className || 
           'unnamed_form';
  }

  private getFormFields(form: HTMLFormElement): string[] {
    const fields: string[] = [];
    const formElements = form.elements;
    
    for (let i = 0; i < formElements.length; i++) {
      const element = formElements[i] as HTMLElement;
      if (this.isFormField(element)) {
        fields.push(this.getFieldName(element));
      }
    }
    
    return fields;
  }

  private getDeviceType(): string {
    const width = window.innerWidth;
    if (width < 768) return 'mobile';
    if (width < 1024) return 'tablet';
    return 'desktop';
  }

  getUserMetrics(): UserMetrics {
    return {
      userId: this.generateUserId(),
      sessionId: this.generateSessionId(),
      pageViews: this.pageEngagement.size,
      timeOnSite: Date.now() - this.sessionStartTime,
      bounceRate: this.calculateBounceRate(),
      conversionEvents: this.getConversionEvents(),
      deviceInfo: this.getDeviceInfo(),
      locationInfo: {
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
      }
    };
  }

  private generateUserId(): string {
    let userId = localStorage.getItem('legalflow_user_id');
    if (!userId) {
      userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem('legalflow_user_id', userId);
    }
    return userId;
  }

  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private calculateBounceRate(): number {
    return this.pageEngagement.size <= 1 ? 1 : 0;
  }

  private getConversionEvents(): string[] {
    // Implementar lógica para obtener eventos de conversión
    return [];
  }

  private getDeviceInfo(): DeviceInfo {
    return {
      userAgent: navigator.userAgent,
      screenResolution: `${screen.width}x${screen.height}`,
      viewport: `${window.innerWidth}x${window.innerHeight}`,
      deviceType: this.getDeviceType() as 'mobile' | 'tablet' | 'desktop'
    };
  }

  getEngagementMetrics() {
    return {
      scrollDepth: this.scrollDepth,
      maxScrollDepth: this.maxScrollDepth,
      clickHeatmap: Object.fromEntries(this.clickHeatmap),
      formInteractions: Object.fromEntries(this.formInteractions),
      pageEngagement: Object.fromEntries(this.pageEngagement),
      sessionDuration: Date.now() - this.sessionStartTime,
      lastActivity: this.lastActivity
    };
  }
}
