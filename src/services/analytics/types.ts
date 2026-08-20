
export interface AnalyticsEvent {
  event: string;
  category: string;
  action: string;
  label?: string;
  value?: number;
  customDimensions?: Record<string, string | number>;
  userId?: string;
  sessionId?: string;
  timestamp?: number;
  url?: string;
  referrer?: string;
  userAgent?: string;
}

export interface UserMetrics {
  userId: string;
  sessionId: string;
  pageViews: number;
  timeOnSite: number;
  bounceRate: number;
  conversionEvents: string[];
  deviceInfo: DeviceInfo;
  locationInfo?: LocationInfo;
}

export interface DeviceInfo {
  userAgent: string;
  screenResolution: string;
  viewport: string;
  deviceType: 'mobile' | 'tablet' | 'desktop';
}

export interface LocationInfo {
  country?: string;
  city?: string;
  timezone: string;
}

export interface PerformanceMetrics {
  pageLoadTime: number;
  domContentLoaded: number;
  firstContentfulPaint: number;
  largestContentfulPaint: number;
  cumulativeLayoutShift: number;
  firstInputDelay: number;
}

export interface ConversionFunnel {
  step: string;
  completionRate: number;
  dropOffRate: number;
  averageTime: number;
  userCount: number;
}

export interface SessionData {
  id: string;
  userId: string;
  startTime: number;
  endTime?: number;
  pageViews: number;
  events: AnalyticsEvent[];
  deviceInfo: DeviceInfo;
  referrer?: string;
}
