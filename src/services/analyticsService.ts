
interface AnalyticsEvent {
  event: string;
  category: string;
  action: string;
  label?: string;
  value?: number;
}

class AnalyticsService {
  private gaTrackingId: string;
  private isInitialized: boolean = false;

  constructor() {
    this.gaTrackingId = 'G-XXXXXXXXXX'; // Reemplazar con tu ID de Google Analytics
    this.initializeGA();
  }

  private initializeGA() {
    if (typeof window !== 'undefined' && !this.isInitialized) {
      // Cargar Google Analytics
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${this.gaTrackingId}`;
      document.head.appendChild(script);

      script.onload = () => {
        (window as any).dataLayer = (window as any).dataLayer || [];
        function gtag(...args: any[]) {
          (window as any).dataLayer.push(args);
        }
        (window as any).gtag = gtag;

        gtag('js', new Date());
        gtag('config', this.gaTrackingId);
        this.isInitialized = true;
      };
    }
  }

  trackEvent(eventData: AnalyticsEvent) {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', eventData.action, {
        event_category: eventData.category,
        event_label: eventData.label,
        value: eventData.value
      });
    }

    // También registrar en consola para desarrollo
    console.log('Analytics Event:', eventData);
  }

  trackPageView(page: string, title?: string) {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('config', this.gaTrackingId, {
        page_path: page,
        page_title: title
      });
    }

    console.log('Page View:', { page, title });
  }

  trackTramiteCreated(tramiteType: string) {
    this.trackEvent({
      event: 'tramite_created',
      category: 'Tramites',
      action: 'create',
      label: tramiteType
    });
  }

  trackDocumentUploaded(documentType: string) {
    this.trackEvent({
      event: 'document_uploaded',
      category: 'Documents',
      action: 'upload',
      label: documentType
    });
  }

  trackPaymentAttempt(amount: number, currency: string) {
    this.trackEvent({
      event: 'payment_attempt',
      category: 'Payments',
      action: 'attempt',
      label: currency,
      value: amount
    });
  }

  trackPaymentSuccess(amount: number, currency: string) {
    this.trackEvent({
      event: 'payment_success',
      category: 'Payments',
      action: 'success',
      label: currency,
      value: amount
    });
  }
}

export const analyticsService = new AnalyticsService();
