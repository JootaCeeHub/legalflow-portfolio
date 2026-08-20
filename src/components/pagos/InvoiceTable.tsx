
import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LoadingSpinner from '@/components/ui/loading-spinner';

interface Invoice {
  id: number;
  concepto: string;
  monto: number;
  estado: string;
  fecha: string;
}

interface InvoiceTableProps {
  facturas: Invoice[];
  processingPayment: string | null;
  onPay: (facturaId: number) => void;
  onStripeCheckout: (facturaId: number) => void;
}

const InvoiceTable: React.FC<InvoiceTableProps> = ({
  facturas,
  processingPayment,
  onPay,
  onStripeCheckout
}) => {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <div className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Facturas</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Concepto</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Monto</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fecha</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Acción</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {facturas.map((factura) => (
              <motion.tr
                key={factura.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="hover:bg-gray-50"
              >
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{factura.concepto}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">€{factura.monto}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full flex items-center gap-1 w-fit ${
                    factura.estado === "Pagado" 
                      ? "bg-green-100 text-green-800" 
                      : "bg-yellow-100 text-yellow-800"
                  }`}>
                    {factura.estado === "Pagado" ? (
                      <CheckCircle2 className="w-3 h-3" />
                    ) : (
                      <AlertCircle className="w-3 h-3" />
                    )}
                    {factura.estado}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{factura.fecha}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {factura.estado === "Pendiente" && (
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        onClick={() => onPay(factura.id)}
                        disabled={processingPayment === factura.id.toString()}
                      >
                        {processingPayment === factura.id.toString() ? (
                          <LoadingSpinner size="sm" color="text-white" />
                        ) : (
                          "Pagar"
                        )}
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => onStripeCheckout(factura.id)}
                      >
                        Stripe
                      </Button>
                    </div>
                  )}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InvoiceTable;
