
// Test utilities for the application
// Note: These utilities are designed for use with testing frameworks

import type { ReactElement } from 'react';

// Mock data generators
export const mockUser = {
  id: 'test-user-id',
  email: 'test@example.com',
  name: 'Test User',
  role: 'user'
};

export const mockAnalyticsEvent = {
  event: 'test_event',
  category: 'Test',
  action: 'test_action',
  label: 'test_label',
  value: 100
};

export const mockFormData = {
  nombre: 'Test User',
  email: 'test@example.com',
  telefono: '+1234567890',
  asunto: 'Test Subject',
  mensaje: 'Test message content'
};

// Custom hooks for testing
export const useTestAnalytics = () => {
  const events: any[] = [];
  
  const trackEvent = (event: any) => {
    events.push(event);
  };
  
  const getEvents = () => events;
  const clearEvents = () => { events.length = 0; };
  
  return { trackEvent, getEvents, clearEvents };
};

// Mock function creator (framework-agnostic)
const createMockFn = () => {
  const calls: any[][] = [];
  const fn = (...args: any[]) => {
    calls.push(args);
  };
  fn.calls = calls;
  fn.mockClear = () => { calls.length = 0; };
  return fn;
};

// Mock implementations
export const mockLocalStorage = {
  getItem: createMockFn(),
  setItem: createMockFn(),
  removeItem: createMockFn(),
  clear: createMockFn()
};

export const mockNavigator = {
  userAgent: 'Mozilla/5.0 (Test Environment)',
  language: 'es-ES',
  languages: ['es-ES', 'en-US']
};

// Performance testing utilities
export const measurePerformance = (name: string, fn: () => void) => {
  const start = performance.now();
  fn();
  const end = performance.now();
  return end - start;
};

export const measureAsyncPerformance = async (name: string, fn: () => Promise<void>) => {
  const start = performance.now();
  await fn();
  const end = performance.now();
  return end - start;
};

// Analytics testing utilities
export const mockAnalyticsService = {
  trackEvent: createMockFn(),
  trackPageView: createMockFn(),
  trackConversion: createMockFn(),
  trackContactFormSubmission: createMockFn(),
  trackServiceInquiry: createMockFn(),
  trackDocumentDownload: createMockFn(),
  trackError: createMockFn(),
  getUserMetrics: createMockFn(),
  getPerformanceMetrics: createMockFn(),
  getEngagementMetrics: createMockFn(),
  generateReport: createMockFn(),
  clearEvents: createMockFn()
};

// Error testing utilities
export const mockErrorHandler = {
  handleError: createMockFn(),
  getErrors: createMockFn(),
  clearErrors: createMockFn()
};

// API testing utilities
export const mockAPIResponse = (data: any, status = 200) => {
  return Promise.resolve({
    ok: status >= 200 && status < 300,
    status,
    json: () => Promise.resolve(data),
    text: () => Promise.resolve(JSON.stringify(data))
  });
};

export const mockAPIError = (message: string, status = 500) => {
  return Promise.reject(new Error(message));
};

// Mock Supabase client
export const mockSupabaseClient = {
  auth: {
    signUp: createMockFn(),
    signIn: createMockFn(),
    signOut: createMockFn(),
    getUser: createMockFn(),
    onAuthStateChange: createMockFn()
  },
  from: (table: string) => ({
    select: createMockFn(),
    insert: createMockFn(),
    update: createMockFn(),
    delete: createMockFn(),
    eq: createMockFn(),
    order: createMockFn(),
    limit: createMockFn()
  })
};

// Test data cleanup
export const cleanupTestData = () => {
  localStorage.clear();
  sessionStorage.clear();
};
