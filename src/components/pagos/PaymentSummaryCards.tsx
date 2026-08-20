
import React from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Receipt, Clock } from 'lucide-react';

interface Invoice {
  id: number;
  concepto: string;
  monto: number;
  estado: string;
  fecha: string;
}

interface PaymentSummaryCardsProps {
  facturas: Invoice[];
}

const PaymentSummaryCards: React.FC<PaymentSummaryCardsProps> = ({ facturas }) => {
  const pendingTotal = facturas
    .filter(f => f.estado === "Pendiente")
    .reduce((sum, f) => sum + f.monto, 0);
  
  const pendingCount = facturas.filter(f => f.estado === "Pendiente").length;
  
  const lastPaidInvoice = facturas
    .filter(f => f.estado === "Pagado")
    .sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime())[0];
  
  const nextDueInvoice = facturas
    .filter(f => f.estado === "Pendiente")
    .sort((a, b) => new Date(a.fecha).getTime() - new Date(b.fecha).getTime())[0];

  return (
    <div className="grid gap-6 md:grid-cols-3">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-6 rounded-lg shadow-sm space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Balance Total</h2>
          <DollarSign className="w-6 h-6 text-primary" />
        </div>
        <p className="text-3xl font-bold text-gray-900">€{pendingTotal.toFixed(2)}</p>
        <p className="text-sm text-gray-500">{pendingCount} facturas pendientes</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-6 rounded-lg shadow-sm space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Último Pago</h2>
          <Receipt className="w-6 h-6 text-green-500" />
        </div>
        <p className="text-3xl font-bold text-gray-900">
          €{lastPaidInvoice ? lastPaidInvoice.monto.toFixed(2) : '0.00'}
        </p>
        <p className="text-sm text-gray-500">
          {lastPaidInvoice ? lastPaidInvoice.fecha : 'Sin pagos recientes'}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-6 rounded-lg shadow-sm space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Próximo Vencimiento</h2>
          <Clock className="w-6 h-6 text-yellow-500" />
        </div>
        <p className="text-3xl font-bold text-gray-900">
          €{nextDueInvoice ? nextDueInvoice.monto.toFixed(2) : '0.00'}
        </p>
        <p className="text-sm text-gray-500">
          {nextDueInvoice ? nextDueInvoice.fecha : 'Sin vencimientos'}
        </p>
      </motion.div>
    </div>
  );
};

export default PaymentSummaryCards;
