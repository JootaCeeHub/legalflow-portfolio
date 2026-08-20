
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "¿Qué ventajas ofrece la firma digital frente a la firma tradicional?",
    answer: "La firma digital ofrece validez legal internacional, verificación instantánea, mayor seguridad contra falsificaciones, y elimina la necesidad de presencia física, ahorrando tiempo y recursos en procesos documentales."
  },
  {
    question: "¿Cómo garantizan la seguridad de los documentos confidenciales?",
    answer: "Implementamos cifrado de extremo a extremo, autenticación multifactor, almacenamiento en servidores con certificación ISO 27001, auditorías de seguridad regulares y cumplimos con el RGPD y otras normativas internacionales de protección de datos."
  },
  {
    question: "¿Es posible integrar sus servicios con los sistemas que ya utilizamos?",
    answer: "Sí, nuestra plataforma está diseñada para integrarse con los principales sistemas de gestión empresarial, CRM y ERP mediante APIs seguras y conectores específicos, facilitando una transición sin interrupciones en sus operaciones."
  },
  {
    question: "¿Qué soporte ofrecen después de la contratación?",
    answer: "Proporcionamos soporte técnico 24/7, formación personalizada para su equipo, actualizaciones regulares, un gestor de cuenta dedicado y consultoría continua para optimizar el uso de nuestras soluciones según sus necesidades específicas."
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-serif font-bold text-gray-900 sm:text-4xl mb-4">
            Preguntas Frecuentes
          </h2>
          <div className="w-20 h-1 bg-gold-default mx-auto mb-6"></div>
          <p className="mt-4 text-lg text-gray-600">
            Respuestas a las consultas más comunes sobre nuestros servicios jurídicos
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="border border-gray-200 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-accent/30 transition-colors"
              >
                <h3 className="text-lg font-medium text-gray-900">{faq.question}</h3>
                <ChevronDown
                  className={`w-5 h-5 text-gray-500 transition-transform ${
                    openIndex === index ? "transform rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-96" : "max-h-0"
                }`}
              >
                <div className="p-6 pt-0 text-gray-600 bg-white">
                  {faq.answer}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
