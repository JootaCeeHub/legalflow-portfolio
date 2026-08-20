
import { motion } from "framer-motion";
import { CreditCard } from "lucide-react";
import Navbar from "@/components/Navbar";
import PaymentSummaryCards from "@/components/pagos/PaymentSummaryCards";
import InvoiceTable from "@/components/pagos/InvoiceTable";
import { usePaymentProcessing } from "@/hooks/usePaymentProcessing";

const Pagos = () => {
  const facturas = [
    {
      id: 1,
      concepto: "Trámite de Registro de Marca",
      monto: 299.99,
      estado: "Pendiente",
      fecha: "2024-02-15"
    },
    {
      id: 2,
      concepto: "Constitución de Sociedad",
      monto: 599.99,
      estado: "Pagado",
      fecha: "2024-02-10"
    },
    {
      id: 3,
      concepto: "Licencia de Actividad",
      monto: 149.99,
      estado: "Pendiente",
      fecha: "2024-02-20"
    }
  ];

  const { processingPayment, handlePay, handleStripeCheckout } = usePaymentProcessing(facturas);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="flex items-center gap-3">
            <CreditCard className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-bold text-gray-900">Pagos y Facturación</h1>
          </div>

          <PaymentSummaryCards facturas={facturas} />

          <InvoiceTable
            facturas={facturas}
            processingPayment={processingPayment}
            onPay={handlePay}
            onStripeCheckout={handleStripeCheckout}
          />
        </motion.div>
      </main>
    </div>
  );
};

export default Pagos;
