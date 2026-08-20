
import { useState, useCallback, useEffect } from 'react';
import { stripePaymentService, PaymentData, PaymentHistory, SubscriptionInfo } from '@/services/stripePaymentService';
import { useToast } from '@/hooks/use-toast';
import { useSupabaseAuth } from '@/hooks/useSupabaseAuth';

export const useAdvancedPayments = () => {
  const [processingPayment, setProcessingPayment] = useState<string | null>(null);
  const [paymentHistory, setPaymentHistory] = useState<PaymentHistory[]>([]);
  const [subscriptionInfo, setSubscriptionInfo] = useState<SubscriptionInfo>({ subscribed: false });
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const { user } = useSupabaseAuth();

  const processPayment = useCallback(async (paymentData: PaymentData, paymentId?: string) => {
    if (!user) {
      toast({
        title: 'Error de autenticación',
        description: 'Debes iniciar sesión para realizar pagos',
        variant: 'destructive',
      });
      return;
    }

    setProcessingPayment(paymentId || 'payment');
    
    try {
      const result = await stripePaymentService.createPayment({
        ...paymentData,
        customerEmail: user.email
      });

      if (result.success && result.sessionUrl) {
        // Open Stripe checkout in a new tab
        window.open(result.sessionUrl, '_blank');
        
        toast({
          title: 'Procesando pago',
          description: 'Serás redirigido a Stripe para completar el pago',
        });
      } else {
        throw new Error(result.error || 'Error al procesar el pago');
      }
    } catch (error) {
      toast({
        title: 'Error de pago',
        description: error instanceof Error ? error.message : 'Error desconocido',
        variant: 'destructive',
      });
    } finally {
      setProcessingPayment(null);
    }
  }, [user, toast]);

  const createSubscription = useCallback(async (priceId: string) => {
    if (!user) {
      toast({
        title: 'Error de autenticación',
        description: 'Debes iniciar sesión para suscribirte',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);
    
    try {
      const result = await stripePaymentService.createSubscription({
        priceId,
        metadata: {
          user_id: user.id,
          user_email: user.email
        }
      });

      if (result.success && result.sessionUrl) {
        window.open(result.sessionUrl, '_blank');
        
        toast({
          title: 'Iniciando suscripción',
          description: 'Serás redirigido a Stripe para completar la suscripción',
        });
      } else {
        throw new Error(result.error || 'Error al crear la suscripción');
      }
    } catch (error) {
      toast({
        title: 'Error de suscripción',
        description: error instanceof Error ? error.message : 'Error desconocido',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  }, [user, toast]);

  const openCustomerPortal = useCallback(async () => {
    if (!user) {
      toast({
        title: 'Error de autenticación',
        description: 'Debes iniciar sesión para gestionar tu suscripción',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);
    
    try {
      const result = await stripePaymentService.createCustomerPortal();
      
      if (result.success && result.portalUrl) {
        window.open(result.portalUrl, '_blank');
      } else {
        throw new Error(result.error || 'Error al abrir el portal');
      }
    } catch (error) {
      toast({
        title: 'Error del portal',
        description: error instanceof Error ? error.message : 'Error desconocido',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  }, [user, toast]);

  const refreshSubscription = useCallback(async () => {
    try {
      const info = await stripePaymentService.checkSubscription();
      setSubscriptionInfo(info);
      return info;
    } catch (error) {
      console.error('Error refreshing subscription:', error);
      return subscriptionInfo;
    }
  }, [subscriptionInfo]);

  const loadPaymentHistory = useCallback(async () => {
    try {
      setLoading(true);
      const history = await stripePaymentService.getPaymentHistory();
      setPaymentHistory(history);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'No se pudo cargar el historial de pagos',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  // Auto-refresh subscription info on user change
  useEffect(() => {
    if (user) {
      refreshSubscription();
      loadPaymentHistory();
    }
  }, [user, refreshSubscription, loadPaymentHistory]);

  return {
    processPayment,
    createSubscription,
    openCustomerPortal,
    refreshSubscription,
    loadPaymentHistory,
    processingPayment,
    paymentHistory,
    subscriptionInfo,
    loading,
    isSubscribed: subscriptionInfo.subscribed,
    subscriptionTier: subscriptionInfo.tier
  };
};
