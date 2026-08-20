import { AnalyticsEvent } from './types';
import { errorHandler } from '@/utils/errorHandler';

export class EventTracker {
  private events: AnalyticsEvent[] = [];
  private maxEvents = 1000;
  private batchSize = 10;
  private flushInterval: NodeJS.Timeout | null = null;
  private isDestroyed = false;

  constructor() {
    this.initializeTracker();
  }

  private initializeTracker() {
    // Flush events every 30 seconds
    this.flushInterval = setInterval(() => {
      if (!this.isDestroyed) {
        this.flush();
      }
    }, 30000);

    // Load stored events from localStorage
    this.loadStoredEvents();
  }

  public trackEvent(event: AnalyticsEvent) {
    if (this.isDestroyed) return;

    try {
      // Add timestamp if not present
      const enrichedEvent = {
        ...event,
        timestamp: event.timestamp || Date.now(),
        sessionId: this.getSessionId(),
        pageUrl: window.location.href,
        userAgent: navigator.userAgent
      };

      this.events.push(enrichedEvent);

      // Maintain max events limit
      if (this.events.length > this.maxEvents) {
        this.events = this.events.slice(-this.maxEvents);
      }

      // Flush if batch is full
      if (this.events.length >= this.batchSize) {
        this.flush();
      }

      // Send to Google Analytics if available
      this.sendToGoogleAnalytics(enrichedEvent);

    } catch (error) {
      console.error('Error tracking event:', error);
    }
  }

  public flush() {
    if (this.isDestroyed || this.events.length === 0) return;

    try {
      // Send to external services
      this.sendToExternalServices();
      
      // Store locally for backup
      this.sendToLocalStorage();
      
      // Clear processed events
      this.events = [];
    } catch (error) {
      console.warn('Failed to flush events:', error);
    }
  }

  private sendToExternalServices() {
    if (this.events.length === 0) return;

    // Send to analytics endpoint (if available)
    if (process.env.NODE_ENV === 'production') {
      try {
        fetch('/api/analytics', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ events: this.events })
        }).catch(error => {
          console.warn('Failed to send analytics to server:', error);
        });
      } catch (error) {
        console.warn('Analytics API not available:', error);
      }
    }
  }

  private sendToLocalStorage() {
    try {
      const existingEvents = this.getStoredEventsFromStorage();
      const allEvents = [...existingEvents, ...this.events];
      
      // Keep only last 100 events in localStorage
      const eventsToStore = allEvents.slice(-100);
      
      localStorage.setItem('analytics_events', JSON.stringify(eventsToStore));
    } catch (error) {
      console.warn('Failed to store events locally:', error);
    }
  }

  private loadStoredEvents() {
    try {
      const stored = this.getStoredEventsFromStorage();
      // Don't load all stored events into memory, just keep them in storage
      console.log(`Found ${stored.length} stored analytics events`);
    } catch (error) {
      console.warn('Failed to load stored events:', error);
    }
  }

  private getStoredEventsFromStorage(): AnalyticsEvent[] {
    try {
      const stored = localStorage.getItem('analytics_events');
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.warn('Failed to parse stored events:', error);
      return [];
    }
  }

  public getStoredEvents(): AnalyticsEvent[] {
    // Return current events in memory, not from localStorage to avoid recursion
    return [...this.events];
  }

  private sendToGoogleAnalytics(event: AnalyticsEvent) {
    try {
      if ((window as any).gtag) {
        (window as any).gtag('event', event.action, {
          event_category: event.category,
          event_label: event.label,
          value: event.value,
          custom_map: event.customDimensions || {}
        });
      }
    } catch (error) {
      console.warn('Failed to send to Google Analytics:', error);
    }
  }

  private getSessionId(): string {
    const sessionId = sessionStorage.getItem('analytics_session_id');
    if (sessionId) {
      return sessionId;
    }

    const newSessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    sessionStorage.setItem('analytics_session_id', newSessionId);
    return newSessionId;
  }

  public clearEvents() {
    this.events = [];
    try {
      localStorage.removeItem('analytics_events');
    } catch (error) {
      console.warn('Failed to clear stored events:', error);
    }
  }

  public destroy() {
    this.isDestroyed = true;
    
    if (this.flushInterval) {
      clearInterval(this.flushInterval);
      this.flushInterval = null;
    }
    
    // Final flush
    this.flush();
    
    this.events = [];
  }
}
