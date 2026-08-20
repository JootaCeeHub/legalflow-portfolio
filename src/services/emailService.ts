
interface EmailData {
  to: string;
  subject: string;
  message: string;
  from?: string;
  templateId?: string;
}

class EmailService {
  private serviceId: string;
  private userId: string;
  
  constructor() {
    // Configuración de EmailJS - reemplazar con tus datos reales
    this.serviceId = 'service_legalflow';
    this.userId = 'user_legalflow';
  }

  async sendEmail(emailData: EmailData): Promise<boolean> {
    try {
      // Simulamos el envío de email
      console.log('Enviando email:', emailData);
      
      // En un entorno real, aquí usarías EmailJS:
      // await emailjs.send(this.serviceId, emailData.templateId || 'template_default', {
      //   to_email: emailData.to,
      //   subject: emailData.subject,
      //   message: emailData.message,
      //   from_email: emailData.from || 'noreply@legalflow.com'
      // }, this.userId);
      
      // Simulamos una respuesta exitosa
      await new Promise(resolve => setTimeout(resolve, 1500));
      return true;
    } catch (error) {
      console.error('Error enviando email:', error);
      return false;
    }
  }

  async sendConfirmationEmail(userEmail: string, tramiteId: string): Promise<boolean> {
    return this.sendEmail({
      to: userEmail,
      subject: 'Confirmación de Trámite - LegalFlow',
      message: `Su trámite #${tramiteId} ha sido recibido y está en proceso.`,
      templateId: 'template_confirmation'
    });
  }

  async sendStatusUpdateEmail(userEmail: string, tramiteId: string, status: string): Promise<boolean> {
    return this.sendEmail({
      to: userEmail,
      subject: `Actualización de Trámite #${tramiteId} - LegalFlow`,
      message: `El estado de su trámite ha cambiado a: ${status}`,
      templateId: 'template_status_update'
    });
  }
}

export const emailService = new EmailService();
