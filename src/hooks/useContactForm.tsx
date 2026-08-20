
import { useFormValidation } from "@/hooks/useFormValidation";
import { useAppContext } from "@/contexts/AppContext";
import { emailService } from "@/services/emailService";
import { analyticsService } from "@/services/analyticsService";

export const useContactForm = () => {
  const { dispatch } = useAppContext();
  
  const validationRules = {
    nombre: { 
      required: true, 
      minLength: 2, 
      maxLength: 50 
    },
    email: { 
      required: true, 
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ 
    },
    telefono: { 
      pattern: /^[+]?[\d\s\-()]+$/ 
    },
    asunto: { 
      required: true, 
      minLength: 3, 
      maxLength: 100 
    },
    mensaje: { 
      required: true, 
      minLength: 10, 
      maxLength: 1000 
    }
  };

  const formValidation = useFormValidation({
    nombre: '',
    email: '',
    telefono: '',
    asunto: '',
    mensaje: ''
  }, validationRules);

  const onSubmit = async (formData: any) => {
    try {
      // Enviar email
      const emailSent = await emailService.sendEmail({
        to: 'contacto@legalflow.com',
        subject: `Consulta: ${formData.asunto}`,
        message: `
          Nombre: ${formData.nombre}
          Email: ${formData.email}
          Teléfono: ${formData.telefono || 'No proporcionado'}
          
          Mensaje:
          ${formData.mensaje}
        `,
        from: formData.email
      });

      if (emailSent) {
        dispatch({
          type: 'ADD_NOTIFICATION',
          payload: {
            type: 'success',
            title: 'Mensaje enviado',
            message: 'Mensaje enviado correctamente. Le responderemos pronto.',
            priority: 'medium',
            category: 'general'
          }
        });

        // Track analytics
        analyticsService.trackEvent({
          event: 'contact_form_submitted',
          category: 'Contact',
          action: 'submit',
          label: formData.asunto
        });

        formValidation.reset();
      } else {
        throw new Error('Error al enviar el mensaje');
      }
    } catch (error) {
      dispatch({
        type: 'ADD_NOTIFICATION',
        payload: {
          type: 'error',
          title: 'Error de envío',
          message: 'Error al enviar el mensaje. Intente nuevamente.',
          priority: 'high',
          category: 'general'
        }
      });
    }
  };

  return {
    ...formValidation,
    onSubmit
  };
};
