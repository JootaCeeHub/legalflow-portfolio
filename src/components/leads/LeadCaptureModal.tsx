
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, ArrowRight, User, Mail, Phone, Building } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { useAdvancedForm } from '@/hooks/useAdvancedForm';
import { leadCaptureSchema, LeadCaptureFormData } from '@/utils/validationSchemas';

interface LeadCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  trigger?: string;
  source?: string;
}

const LeadCaptureModal: React.FC<LeadCaptureModalProps> = ({
  isOpen,
  onClose,
  trigger = 'general',
  source = 'website'
}) => {
  const [step, setStep] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);

  const form = useAdvancedForm<LeadCaptureFormData>({
    schema: leadCaptureSchema,
    onSubmit: async (data) => {
      // Aquí se integraría con el backend para guardar el lead
      console.log('Lead captured:', { ...data, source, trigger });
      
      // Simular envío
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setShowSuccess(true);
      setTimeout(() => {
        onClose();
        setShowSuccess(false);
        setStep(1);
        form.reset();
      }, 2000);
    },
    defaultValues: {
      source,
      interest: trigger as any,
    }
  });

  const nextStep = () => {
    if (step === 1) {
      // Validar campos básicos
      const basicFields = ['name', 'email'];
      const hasErrors = basicFields.some(field => {
        const error = form.validateField(field as keyof LeadCaptureFormData, form.data[field as keyof LeadCaptureFormData]);
        return error !== null;
      });
      
      if (!hasErrors && form.data.name && form.data.email) {
        setStep(2);
      }
    }
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
      >
        {showSuccess ? (
          <div className="p-8 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <motion.svg
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="w-8 h-8 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <motion.path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </motion.svg>
            </motion.div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              ¡Gracias por tu interés!
            </h3>
            <p className="text-gray-600">
              Nos pondremos en contacto contigo muy pronto para ayudarte con tus necesidades legales.
            </p>
          </div>
        ) : (
          <>
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    Obtén Asesoría Legal Gratuita
                  </h2>
                  <p className="text-sm text-gray-600 mt-1">
                    Paso {step} de 2 - Completa tus datos
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="mt-4 flex gap-2">
                <div className={`h-2 flex-1 rounded-full ${step >= 1 ? 'bg-primary' : 'bg-gray-200'}`} />
                <div className={`h-2 flex-1 rounded-full ${step >= 2 ? 'bg-primary' : 'bg-gray-200'}`} />
              </div>
            </div>

            <form onSubmit={form.handleSubmit} className="p-6 space-y-4">
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div>
                    <Label htmlFor="name" className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Nombre completo *
                    </Label>
                    <Input
                      id="name"
                      placeholder="Tu nombre completo"
                      {...form.getFieldProps('name')}
                      onChange={(e) => form.setValue('name', e.target.value)}
                    />
                    {form.errors.name && (
                      <p className="text-sm text-red-600 mt-1">{form.errors.name}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="email" className="flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      Email *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="tu@email.com"
                      {...form.getFieldProps('email')}
                      onChange={(e) => form.setValue('email', e.target.value)}
                    />
                    {form.errors.email && (
                      <p className="text-sm text-red-600 mt-1">{form.errors.email}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="phone" className="flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      Teléfono
                    </Label>
                    <Input
                      id="phone"
                      placeholder="+34 600 000 000"
                      {...form.getFieldProps('phone')}
                      onChange={(e) => form.setValue('phone', e.target.value)}
                    />
                  </div>

                  <div>
                    <Label htmlFor="company" className="flex items-center gap-2">
                      <Building className="w-4 h-4" />
                      Empresa
                    </Label>
                    <Input
                      id="company"
                      placeholder="Nombre de tu empresa"
                      {...form.getFieldProps('company')}
                      onChange={(e) => form.setValue('company', e.target.value)}
                    />
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div>
                    <Label htmlFor="interest">¿Qué tipo de servicio necesitas? *</Label>
                    <Select
                      value={form.data.interest}
                      onValueChange={(value) => form.setValue('interest', value as any)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona un servicio" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="empresas">Servicios Empresariales</SelectItem>
                        <SelectItem value="civiles">Trámites Civiles</SelectItem>
                        <SelectItem value="propiedad-intelectual">Propiedad Intelectual</SelectItem>
                        <SelectItem value="consultoria">Consultoría Legal</SelectItem>
                        <SelectItem value="general">Consulta General</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="budget">Presupuesto estimado</Label>
                    <Select
                      value={form.data.budget}
                      onValueChange={(value) => form.setValue('budget', value as any)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona tu presupuesto" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="under-1000">Menos de 1,000€</SelectItem>
                        <SelectItem value="1000-5000">1,000€ - 5,000€</SelectItem>
                        <SelectItem value="5000-10000">5,000€ - 10,000€</SelectItem>
                        <SelectItem value="over-10000">Más de 10,000€</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="timeline">¿Cuándo necesitas el servicio?</Label>
                    <Select
                      value={form.data.timeline}
                      onValueChange={(value) => form.setValue('timeline', value as any)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona el tiempo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="immediate">Inmediatamente</SelectItem>
                        <SelectItem value="within-month">En el próximo mes</SelectItem>
                        <SelectItem value="within-quarter">En los próximos 3 meses</SelectItem>
                        <SelectItem value="not-urgent">No es urgente</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="notes">Detalles adicionales</Label>
                    <Textarea
                      id="notes"
                      placeholder="Cuéntanos más sobre tu situación..."
                      rows={3}
                      value={form.data.notes || ''}
                      onChange={(e) => form.setValue('notes', e.target.value)}
                    />
                  </div>
                </motion.div>
              )}

              <div className="flex justify-between pt-4">
                {step > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={prevStep}
                  >
                    Anterior
                  </Button>
                )}
                
                {step < 2 ? (
                  <Button
                    type="button"
                    onClick={nextStep}
                    className="ml-auto"
                    disabled={!form.data.name || !form.data.email}
                  >
                    Siguiente
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    disabled={form.isSubmitting}
                    className="ml-auto"
                  >
                    {form.isSubmitting ? 'Enviando...' : 'Enviar Solicitud'}
                  </Button>
                )}
              </div>
            </form>
          </>
        )}
      </motion.div>
    </div>
  );
};

export default LeadCaptureModal;
