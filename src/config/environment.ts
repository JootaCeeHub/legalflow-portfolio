
// Environment configuration for LegalFlow
export interface EnvironmentConfig {
  app: {
    name: string;
    version: string;
    environment: 'development' | 'staging' | 'production';
    baseUrl: string;
  };
  supabase: {
    url: string;
    anonKey: string;
    serviceRoleKey?: string;
    isConfigured: boolean;
  };
  stripe: {
    publishableKey: string;
    secretKey?: string;
    webhookSecret?: string;
    isConfigured: boolean;
  };
  features: {
    authentication: boolean;
    payments: boolean;
    fileUpload: boolean;
    analytics: boolean;
    emailService: boolean;
  };
  limits: {
    maxFileSize: number;
    maxDocuments: number;
    sessionTimeout: number;
  };
  mode: {
    isDevelopment: boolean;
    isProduction: boolean;
    isMockMode: boolean;
  };
}

const getEnvironment = (): EnvironmentConfig['app']['environment'] => {
  if (typeof window === 'undefined') return 'development';
  
  const hostname = window.location.hostname;
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return 'development';
  } else if (hostname.includes('staging') || hostname.includes('dev')) {
    return 'staging';
  }
  return 'production';
};

// Safe environment variable access
const getEnvVar = (key: string, defaultValue: string = ''): string => {
  try {
    return import.meta.env[key] || defaultValue;
  } catch (error) {
    console.warn(`Failed to access environment variable ${key}:`, error);
    return defaultValue;
  }
};

const supabaseUrl = getEnvVar('VITE_SUPABASE_URL');
const supabaseAnonKey = getEnvVar('VITE_SUPABASE_ANON_KEY');
const stripeKey = getEnvVar('VITE_STRIPE_PUBLISHABLE_KEY');

const isSupabaseConfigured = Boolean(
  supabaseUrl && 
  supabaseAnonKey && 
  supabaseUrl !== 'https://placeholder.supabase.co' &&
  supabaseAnonKey !== 'placeholder_anon_key'
);

const isStripeConfigured = Boolean(
  stripeKey && 
  stripeKey !== 'pk_test_placeholder'
);

export const environment: EnvironmentConfig = {
  app: {
    name: 'LegalFlow',
    version: '1.0.0',
    environment: getEnvironment(),
    baseUrl: typeof window !== 'undefined' ? window.location.origin : '',
  },
  supabase: {
    url: supabaseUrl,
    anonKey: supabaseAnonKey,
    serviceRoleKey: getEnvVar('VITE_SUPABASE_SERVICE_ROLE_KEY'),
    isConfigured: isSupabaseConfigured,
  },
  stripe: {
    publishableKey: stripeKey,
    secretKey: getEnvVar('VITE_STRIPE_SECRET_KEY'),
    webhookSecret: getEnvVar('VITE_STRIPE_WEBHOOK_SECRET'),
    isConfigured: isStripeConfigured,
  },
  features: {
    authentication: true, // Always enabled with mock fallback
    payments: isStripeConfigured,
    fileUpload: isSupabaseConfigured,
    analytics: false, // TODO: Enable after analytics setup
    emailService: false, // TODO: Enable after email service setup
  },
  limits: {
    maxFileSize: 10 * 1024 * 1024, // 10MB
    maxDocuments: 100,
    sessionTimeout: 24 * 60 * 60 * 1000, // 24 hours
  },
  mode: {
    isDevelopment: getEnvironment() === 'development',
    isProduction: getEnvironment() === 'production',
    isMockMode: !isSupabaseConfigured,
  },
};

// Validation helpers
export const validateEnvironment = (): { isValid: boolean; errors: string[]; warnings: string[] } => {
  const errors: string[] = [];
  const warnings: string[] = [];
  
  if (environment.app.environment === 'production') {
    if (!environment.supabase.isConfigured) {
      errors.push('Supabase not configured for production - database features will not work');
    }
    if (!environment.stripe.isConfigured) {
      warnings.push('Stripe not configured for production - payment features will be disabled');
    }
  } else {
    // Development warnings
    if (!environment.supabase.isConfigured) {
      warnings.push('Supabase not configured - using mock authentication and storage');
    }
    if (!environment.stripe.isConfigured) {
      warnings.push('Stripe not configured - using mock payment processing');
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
};

export const isFeatureEnabled = (feature: keyof EnvironmentConfig['features']): boolean => {
  return environment.features[feature];
};

export const isDevelopment = () => environment.mode.isDevelopment;
export const isProduction = () => environment.mode.isProduction;
export const isMockMode = () => environment.mode.isMockMode;

// Environment status logger
export const logEnvironmentStatus = (): void => {
  const status = validateEnvironment();
  
  console.group('🔧 LegalFlow Environment Status');
  console.log(`Environment: ${environment.app.environment}`);
  console.log(`Mock Mode: ${environment.mode.isMockMode ? '✅ Active' : '❌ Disabled'}`);
  console.log(`Supabase: ${environment.supabase.isConfigured ? '✅ Configured' : '⚠️ Not configured'}`);
  console.log(`Stripe: ${environment.stripe.isConfigured ? '✅ Configured' : '⚠️ Not configured'}`);
  
  if (status.warnings.length > 0) {
    console.warn('Warnings:');
    status.warnings.forEach(warning => console.warn(`  - ${warning}`));
  }
  
  if (status.errors.length > 0) {
    console.error('Errors:');
    status.errors.forEach(error => console.error(`  - ${error}`));
  }
  
  console.groupEnd();
};

// Auto-log environment status in development
if (isDevelopment()) {
  logEnvironmentStatus();
}
