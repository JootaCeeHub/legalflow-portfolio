
import { supabase, SUPABASE_CONFIG } from '@/config/supabase';
import { Database } from '@/types/supabase';

export interface PaymentData {
  amount: number;
  currency: string;
  description: string;
  customerEmail?: string;
  metadata?: Record<string, string>;
}

export interface PaymentResult {
  success: boolean;
  paymentId?: string;
  sessionUrl?: string;
  error?: string;
}

export interface SubscriptionData {
  priceId: string;
  metadata?: Record<string, string>;
}

export interface SubscriptionResult {
  success: boolean;
  subscriptionId?: string;
  sessionUrl?: string;
  error?: string;
}

export interface PaymentHistory {
  id: string;
  amount: number;
  currency: string;
  status: string;
  description: string;
  created_at: string;
  invoice_url?: string;
}

export interface SubscriptionInfo {
  subscribed: boolean;
  tier?: string;
  status?: string;
  currentPeriodEnd?: string;
  cancelAtPeriodEnd?: boolean;
}

class StripePaymentService {
  private static instance: StripePaymentService;

  static getInstance(): StripePaymentService {
    if (!StripePaymentService.instance) {
      StripePaymentService.instance = new StripePaymentService();
    }
    return StripePaymentService.instance;
  }

  // One-time payment processing
  async createPayment(paymentData: PaymentData): Promise<PaymentResult> {
    try {
      if (!SUPABASE_CONFIG.isConfigured) {
        // Mock implementation for development
        return this.mockCreatePayment(paymentData);
      }

      const { data, error } = await supabase.functions.invoke(
        SUPABASE_CONFIG.functions.createPayment,
        {
          body: {
            amount: Math.round(paymentData.amount * 100), // Convert to cents
            currency: paymentData.currency,
            description: paymentData.description,
            metadata: paymentData.metadata || {}
          }
        }
      );

      if (error) {
        throw new Error(error.message);
      }

      return {
        success: true,
        sessionUrl: data.session_url,
        paymentId: data.payment_id
      };
    } catch (error) {
      console.error('Payment creation failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Payment failed'
      };
    }
  }

  // Subscription management
  async createSubscription(subscriptionData: SubscriptionData): Promise<SubscriptionResult> {
    try {
      if (!SUPABASE_CONFIG.isConfigured) {
        return this.mockCreateSubscription(subscriptionData);
      }

      const { data, error } = await supabase.functions.invoke('create-subscription', {
        body: {
          price_id: subscriptionData.priceId,
          metadata: subscriptionData.metadata || {}
        }
      });

      if (error) {
        throw new Error(error.message);
      }

      return {
        success: true,
        sessionUrl: data.session_url,
        subscriptionId: data.subscription_id
      };
    } catch (error) {
      console.error('Subscription creation failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Subscription failed'
      };
    }
  }

  async checkSubscription(): Promise<SubscriptionInfo> {
    try {
      if (!SUPABASE_CONFIG.isConfigured) {
        return this.mockCheckSubscription();
      }

      const { data, error } = await supabase.functions.invoke(
        SUPABASE_CONFIG.functions.checkSubscription
      );

      if (error) {
        throw new Error(error.message);
      }

      return {
        subscribed: data.subscribed,
        tier: data.tier,
        status: data.status,
        currentPeriodEnd: data.current_period_end,
        cancelAtPeriodEnd: data.cancel_at_period_end
      };
    } catch (error) {
      console.error('Subscription check failed:', error);
      return {
        subscribed: false
      };
    }
  }

  async createCustomerPortal(): Promise<{ success: boolean; portalUrl?: string; error?: string }> {
    try {
      if (!SUPABASE_CONFIG.isConfigured) {
        return {
          success: true,
          portalUrl: 'https://billing.stripe.com/session/demo'
        };
      }

      const { data, error } = await supabase.functions.invoke(
        SUPABASE_CONFIG.functions.customerPortal
      );

      if (error) {
        throw new Error(error.message);
      }

      return {
        success: true,
        portalUrl: data.portal_url
      };
    } catch (error) {
      console.error('Customer portal creation failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Portal creation failed'
      };
    }
  }

  async getPaymentHistory(): Promise<PaymentHistory[]> {
    try {
      if (!SUPABASE_CONFIG.isConfigured) {
        return this.mockGetPaymentHistory();
      }

      const { data, error } = await supabase
        .from(SUPABASE_CONFIG.tables.payments)
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        throw new Error(error.message);
      }

      return data.map(payment => ({
        id: payment.id,
        amount: payment.amount / 100, // Convert from cents
        currency: payment.currency,
        status: payment.status,
        description: payment.description,
        created_at: payment.created_at,
        invoice_url: payment.invoice_url
      }));
    } catch (error) {
      console.error('Payment history fetch failed:', error);
      return [];
    }
  }

  // Mock implementations for development
  private async mockCreatePayment(paymentData: PaymentData): Promise<PaymentResult> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const success = Math.random() > 0.1; // 90% success rate
    
    if (success) {
      return {
        success: true,
        paymentId: `pi_mock_${Date.now()}`,
        sessionUrl: `https://checkout.stripe.com/pay/mock_${Date.now()}`
      };
    } else {
      return {
        success: false,
        error: 'Pago rechazado por el banco'
      };
    }
  }

  private async mockCreateSubscription(subscriptionData: SubscriptionData): Promise<SubscriptionResult> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      success: true,
      subscriptionId: `sub_mock_${Date.now()}`,
      sessionUrl: `https://checkout.stripe.com/pay/sub_mock_${Date.now()}`
    };
  }

  private mockCheckSubscription(): SubscriptionInfo {
    return {
      subscribed: false,
      tier: 'free',
      status: 'inactive'
    };
  }

  private mockGetPaymentHistory(): PaymentHistory[] {
    return [
      {
        id: '1',
        amount: 299.99,
        currency: 'EUR',
        status: 'succeeded',
        description: 'Registro de Marca',
        created_at: new Date(Date.now() - 86400000).toISOString(),
        invoice_url: 'https://example.com/invoice/1'
      },
      {
        id: '2',
        amount: 599.99,
        currency: 'EUR',
        status: 'succeeded',
        description: 'Constitución de Sociedad',
        created_at: new Date(Date.now() - 172800000).toISOString(),
        invoice_url: 'https://example.com/invoice/2'
      }
    ];
  }
}

export const stripePaymentService = StripePaymentService.getInstance();
