
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FileCheck, MessageSquare, Users, CreditCard, Bell, Scale } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: <FileCheck className="w-6 h-6" />,
    title: "Firma Digital",
    description: "Firma electrónica con validez legal internacional",
    link: "/firma-digital",
    features: ["Firma electrónica avanzada", "Validez legal", "Verificación en tiempo real"],
    highlight: true,
  },
  {
    icon: <MessageSquare className="w-6 h-6" />,
    title: "Asistente Legal IA",
    description: "Resuelve dudas legales al instante con nuestro asistente virtual",
    link: "/asistente",
    features: ["Respuestas en tiempo real", "Base de conocimiento legal", "Aprendizaje continuo"]
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Directorio Legal",
    description: "Conecta con abogados especializados verificados",
    link: "/directorio",
    features: ["Perfiles verificados", "Especialidades", "Agenda integrada"],
    highlight: true,
  },
  {
    icon: <Scale className="w-6 h-6" />,
    title: "Consultoría Legal",
    description: "Asesoramiento profesional personalizado",
    link: "/consultoria",
    features: ["Consultas personalizadas", "Seguimiento de casos", "Informes detallados"]
  },
  {
    icon: <CreditCard className="w-6 h-6" />,
    title: "Pagos Seguros",
    description: "Gestión de pagos y facturación automatizada",
    link: "/pagos",
    features: ["Pagos seguros", "Facturación automática", "Múltiples métodos"]
  },
  {
    icon: <Bell className="w-6 h-6" />,
    title: "Notificaciones",
    description: "Seguimiento en tiempo real de tus trámites",
    link: "/notificaciones",
    features: ["Alertas personalizadas", "Seguimiento en tiempo real", "Historial completo"]
  },
];

const ServicesGrid = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <h2 className="text-3xl font-serif font-bold text-gray-900 sm:text-4xl mb-4">
            Servicios Jurídicos Integrales
          </h2>
          <div className="w-20 h-1 bg-gold-default mx-auto mb-6"></div>
          <p className="mt-4 text-lg text-gray-600">
            Soluciones avanzadas diseñadas para optimizar cada aspecto de su gestión legal,
            combinando tecnología de vanguardia con asesoramiento especializado.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="hover-lift h-full"
            >
              <Link to={service.link} className="block h-full">
                <div className={`p-8 rounded-2xl h-full flex flex-col ${service.highlight ? "premium-card" : "bg-white border border-gray-100"}`}>
                  <div className={`w-14 h-14 rounded-xl ${service.highlight ? "bg-gradient-to-br from-gold-light to-gold-default" : "bg-primary/10"} flex items-center justify-center text-primary mb-6`}>
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-gray-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
                  <ul className="space-y-3 mb-8 flex-grow">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold-default mr-2"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className={`w-full ${service.highlight ? "premium-button" : "bg-primary/10 text-primary hover:bg-primary/20"}`} 
                    variant={service.highlight ? "default" : "outline"}
                  >
                    Explorar servicio
                  </Button>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
