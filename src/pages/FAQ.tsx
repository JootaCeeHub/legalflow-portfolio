
import { motion } from "framer-motion";
import { HelpCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import ServiceHeader from "@/components/services/ServiceHeader";

const FAQ = () => {
  const generalQuestions = [
    {
      question: "¿Qué servicios ofrece LegalFlow?",
      answer: "LegalFlow ofrece una amplia gama de servicios jurídicos digitales, incluyendo gestión de documentos legales, firma digital certificada, trámites administrativos y civiles, consultoría legal especializada, y asistencia mediante inteligencia artificial para consultas jurídicas básicas."
    },
    {
      question: "¿Cómo puedo solicitar una consulta con un abogado?",
      answer: "Puede solicitar una consulta a través de nuestra plataforma en la sección de 'Consultoría', eligiendo entre modalidades presenciales, por videollamada o chat. También puede llamarnos directamente al número que aparece en la sección de contacto para una atención inmediata."
    },
    {
      question: "¿Cuál es el tiempo de respuesta para consultas urgentes?",
      answer: "Para consultas marcadas como urgentes, garantizamos una respuesta inicial en un máximo de 2 horas en días laborables. Dependiendo de la complejidad del caso, la resolución completa puede requerir un análisis más detallado por parte de nuestros especialistas."
    },
    {
      question: "¿Los documentos generados en la plataforma tienen validez legal?",
      answer: "Sí, todos los documentos generados a través de nuestra plataforma cumplen con la normativa legal vigente y tienen plena validez jurídica. Nuestros modelos son revisados periódicamente por abogados para garantizar su actualización conforme a los cambios legislativos."
    }
  ];

  const documentQuestions = [
    {
      question: "¿Cómo funciona el sistema de firma digital?",
      answer: "Nuestro sistema de firma digital utiliza certificados electrónicos reconocidos que cumplen con el Reglamento eIDAS. El proceso incluye verificación de identidad, firma mediante clave segura, y sellado de tiempo para garantizar la integridad y no repudio del documento firmado."
    },
    {
      question: "¿Puedo compartir documentos con terceros a través de la plataforma?",
      answer: "Sí, la plataforma permite compartir documentos con terceros mediante enlaces seguros o invitaciones por correo electrónico. Puede configurar permisos específicos para cada documento (visualización, comentarios, edición) y establecer fechas de caducidad para el acceso."
    },
    {
      question: "¿Qué medidas de seguridad se aplican a mis documentos?",
      answer: "Todos los documentos se almacenan con cifrado de extremo a extremo y se transmiten mediante conexiones seguras SSL/TLS. Aplicamos políticas estrictas de acceso, copias de seguridad automáticas, y mantenemos registros de auditoría de todas las acciones realizadas sobre los documentos."
    }
  ];

  const paymentQuestions = [
    {
      question: "¿Qué métodos de pago aceptan?",
      answer: "Aceptamos tarjetas de crédito y débito (Visa, Mastercard, American Express), transferencias bancarias, PayPal y pago mediante aplicaciones móviles como Apple Pay y Google Pay. Para servicios empresariales recurrentes, ofrecemos la opción de domiciliación bancaria."
    },
    {
      question: "¿Cómo funciona el sistema de suscripción?",
      answer: "Nuestras suscripciones son mensuales o anuales con renovación automática. Puede cancelar en cualquier momento antes de la siguiente renovación sin penalización. Las suscripciones anuales ofrecen un descuento del 20% respecto al pago mensual."
    },
    {
      question: "¿Ofrecen facturación para empresas?",
      answer: "Sí, emitimos facturas con todos los requisitos legales para empresas. Puede configurar sus datos fiscales en su perfil para que se incluyan automáticamente en todas las facturas. También ofrecemos la posibilidad de consolidar múltiples servicios en una única factura mensual."
    }
  ];

  const legalQuestions = [
    {
      question: "¿Qué debo hacer si recibo una demanda judicial?",
      answer: "Si recibe una demanda judicial, es crucial no ignorarla y actuar con rapidez. Contacte inmediatamente con un abogado para analizar el documento y preparar una respuesta dentro del plazo legal establecido. En nuestra plataforma puede solicitar una consulta urgente para estos casos."
    },
    {
      question: "¿Cómo puedo proteger legalmente mi marca o invención?",
      answer: "Para proteger su marca, debe registrarla ante la Oficina de Propiedad Intelectual correspondiente. Para invenciones, el proceso implica solicitar una patente. Nuestros especialistas en propiedad intelectual pueden asesorarle en todo el proceso, desde la búsqueda de anterioridades hasta la presentación y seguimiento de solicitudes."
    },
    {
      question: "¿Qué documentos necesito para constituir una empresa?",
      answer: "Los documentos básicos incluyen: identificación de los socios fundadores, certificación negativa de nombre, estatutos sociales, acreditación del capital social, y formularios específicos según el tipo de sociedad. Nuestro servicio de constitución de empresas le guía en cada paso y prepara toda la documentación necesaria."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-20">
        <ServiceHeader 
          title="Preguntas Frecuentes"
          description="Encuentre respuestas a las dudas más comunes sobre nuestros servicios, procesos legales y el funcionamiento de la plataforma."
          icon={<HelpCircle className="w-6 h-6 text-primary" />}
        />

        <div className="mt-16 grid md:grid-cols-2 gap-x-12 gap-y-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-xl font-serif font-bold mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm">01</span>
              Preguntas Generales
            </h2>
            <Accordion type="single" collapsible className="w-full">
              {generalQuestions.map((item, index) => (
                <AccordionItem key={index} value={`general-${index}`}>
                  <AccordionTrigger className="text-left">{item.question}</AccordionTrigger>
                  <AccordionContent>{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-xl font-serif font-bold mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm">02</span>
              Documentos y Firma Digital
            </h2>
            <Accordion type="single" collapsible className="w-full">
              {documentQuestions.map((item, index) => (
                <AccordionItem key={index} value={`document-${index}`}>
                  <AccordionTrigger className="text-left">{item.question}</AccordionTrigger>
                  <AccordionContent>{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h2 className="text-xl font-serif font-bold mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm">03</span>
              Pagos y Facturación
            </h2>
            <Accordion type="single" collapsible className="w-full">
              {paymentQuestions.map((item, index) => (
                <AccordionItem key={index} value={`payment-${index}`}>
                  <AccordionTrigger className="text-left">{item.question}</AccordionTrigger>
                  <AccordionContent>{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h2 className="text-xl font-serif font-bold mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm">04</span>
              Consultas Legales Específicas
            </h2>
            <Accordion type="single" collapsible className="w-full">
              {legalQuestions.map((item, index) => (
                <AccordionItem key={index} value={`legal-${index}`}>
                  <AccordionTrigger className="text-left">{item.question}</AccordionTrigger>
                  <AccordionContent>{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-20 mb-16 bg-accent/30 py-12 px-8 rounded-xl text-center"
        >
          <h2 className="text-2xl font-serif font-bold mb-4">¿No encontró lo que buscaba?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Si no ha encontrado respuesta a su pregunta, no dude en contactar con nuestro equipo de soporte o solicitar una consulta legal personalizada.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <motion.button 
              whileHover={{ scale: 1.05 }} 
              className="bg-primary text-white px-8 py-3 rounded-md font-medium hover:bg-primary/90 transition-colors"
            >
              Contactar Soporte
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }} 
              className="bg-white border border-gray-200 text-gray-800 px-8 py-3 rounded-md font-medium hover:bg-gray-50 transition-colors"
            >
              Solicitar Consulta Legal
            </motion.button>
          </div>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
};

export default FAQ;
