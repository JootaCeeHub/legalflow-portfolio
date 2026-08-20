
import { createClient } from '@supabase/supabase-js';
import { Database } from '@/types/supabase';

// Configuration for Supabase connection
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Check if Supabase is properly configured
const isSupabaseConfigured = Boolean(
  supabaseUrl && 
  supabaseAnonKey && 
  supabaseUrl !== 'https://placeholder.supabase.co' &&
  supabaseAnonKey !== 'placeholder_anon_key'
);

// Create Supabase client only if properly configured
export const supabase = isSupabaseConfigured 
  ? createClient<Database>(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
        flowType: 'pkce'
      },
      realtime: {
        params: {
          eventsPerSecond: 10
        }
      },
      global: {
        headers: {
          'x-application-name': 'LegalFlow'
        }
      }
    })
  : null; // Return null when not configured

// Database configuration
export const SUPABASE_CONFIG = {
  url: supabaseUrl,
  anonKey: supabaseAnonKey,
  isConfigured: isSupabaseConfigured,
  tables: {
    profiles: 'profiles',
    documents: 'documents',
    payments: 'payments',
    subscriptions: 'subscriptions',
    digital_signatures: 'digital_signatures',
    legal_consultations: 'legal_consultations',
    notifications: 'notifications',
    audit_logs: 'audit_logs'
  },
  buckets: {
    documents: 'documents',
    signatures: 'signatures',
    avatars: 'avatars'
  },
  functions: {
    createPayment: 'create-payment',
    checkSubscription: 'check-subscription',
    customerPortal: 'customer-portal',
    processDigitalSignature: 'process-digital-signature',
    legalAssistant: 'legal-assistant'
  }
} as const;

// Connection health check
export const checkSupabaseConnection = async (): Promise<boolean> => {
  try {
    if (!SUPABASE_CONFIG.isConfigured || !supabase) {
      console.warn('Supabase not configured - using mock mode');
      return false;
    }
    
    const { error } = await supabase.from('profiles').select('count').limit(1);
    return !error;
  } catch (error) {
    console.error('Supabase connection failed:', error);
    return false;
  }
};

// Safe wrapper for Supabase operations
export const withSupabase = <T>(
  operation: (client: NonNullable<typeof supabase>) => Promise<T>,
  fallback: () => Promise<T>
): Promise<T> => {
  if (!SUPABASE_CONFIG.isConfigured || !supabase) {
    console.warn('Supabase not configured, using fallback operation');
    return fallback();
  }
  
  return operation(supabase);
};
