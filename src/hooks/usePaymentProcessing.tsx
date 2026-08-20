
import { useAdvancedPayments } from '@/hooks/useAdvancedPayments';

interface Invoice {
  id: number;
  concepto: string;
  monto: number;
  estado: string;
  fecha: string;
}

export const usePaymentProcessing = (facturas: Invoice[]) => {
  const {
    processPayment,
    createSubscription,
    openCustomerPortal,
    processingPayment,
    paymentHistory,
    subscriptionInfo
  } = useAdvancedPayments();

  const handlePay = async (facturaId: number) => {
    const factura = facturas.find(f => f.id === facturaId);
    if (!factura) return;

    await processPayment({
      amount: factura.monto,
      currency: 'eur',
      description: factura.concepto,
      metadata: {
        invoice_id: facturaId.toString(),
        invoice_concept: factura.concepto
      }
    }, facturaId.toString());
  };

  const handleStripeCheckout = async (facturaId: number) => {
    const factura = facturas.find(f => f.id === facturaId);
    if (!factura) return;

    await processPayment({
      amount: factura.monto,
      currency: 'eur',
      description: factura.concepto,
      metadata: {
        invoice_id: facturaId.toString(),
        invoice_concept: factura.concepto,
        checkout_type: 'stripe_session'
      }
    }, facturaId.toString());
  };

  const handleSubscriptionPay = async (priceId: string) => {
    await createSubscription(priceId);
  };

  const handleManageSubscription = async () => {
    await openCustomerPortal();
  };

  return {
    processingPayment,
    handlePay,
    handleStripeCheckout,
    handleSubscriptionPay,
    handleManageSubscription,
    paymentHistory,
    subscriptionInfo
  };
};
