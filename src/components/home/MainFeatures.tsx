
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FileText, Clock, Shield, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const mainFeatures = [
  {
    icon: <FileText className="w-7 h-7" />,
    title: "Gestión de Documentos",
    description: "Automatización inteligente con tecnología de análisis avanzado para la creación, revisión y validación de documentos legales con asistencia de IA.",
    link: "/documentos"
  },
  {
    icon: <Clock className="w-7 h-7" />,
    title: "Trámites Express",
    description: "Acelere sus procesos administrativos y jurídicos con asistencia en tiempo real, seguimiento digital y notificaciones automatizadas en cada etapa.",
    link: "/tramites"
  },
  {
    icon: <Shield className="w-7 h-7" />,
    title: "Seguridad Garantizada",
    description: "Protección integral de datos y documentos mediante cifrado de nivel bancario, validación biométrica y cumplimiento con regulaciones internacionales.",
    link: "/seguridad"
  },
];

const MainFeatures = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-accent/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <h2 className="text-3xl font-serif font-bold text-gray-900 sm:text-4xl mb-4">
            Ventajas Exclusivas
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gold-default to-gold-light mx-auto mb-6"></div>
          <p className="mt-4 text-lg text-gray-600">
            Descubra cómo nuestra plataforma transforma su experiencia legal con tecnologías avanzadas y servicios personalizados
          </p>
        </motion.div>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {mainFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="hover-lift"
            >
              <div className="relative p-8 bg-white rounded-2xl shadow-sm border border-gray-100 h-full flex flex-col">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary to-primary/30 rounded-t-2xl"></div>
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/10 to-accent flex items-center justify-center text-primary mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-serif font-semibold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-8 flex-grow">{feature.description}</p>
                <Link to={feature.link}>
                  <Button variant="outline" className="w-full group hover:border-primary/50 transition-all">
                    Explorar
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MainFeatures;
