
import { motion } from "framer-motion";
import { Gavel, Book, Award, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const specializedServices = [
  {
    icon: <Gavel className="w-6 h-6" />,
    title: "Servicios Empresariales",
    description: "Soluciones jurídicas integrales para corporaciones, startups y PyMEs",
    categories: ["Constitución", "Licencias", "Contratos"],
    path: "/empresas"
  },
  {
    icon: <Book className="w-6 h-6" />,
    title: "Trámites Civiles",
    description: "Gestión especializada para particulares en todos los ámbitos del derecho civil",
    categories: ["Testamentos", "Poderes", "Actas"],
    path: "/civiles"
  },
  {
    icon: <Award className="w-6 h-6" />,
    title: "Propiedad Intelectual",
    description: "Protección completa para sus creaciones, innovaciones y activos intangibles",
    categories: ["Marcas", "Patentes", "Derechos de Autor"],
    path: "/propiedad-intelectual"
  },
];

const SpecializedServices = () => {
  return (
    <section className="py-24 bg-accent/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <h2 className="text-3xl font-serif font-bold text-gray-900 sm:text-4xl mb-4">
            Áreas de Especialización
          </h2>
          <div className="w-20 h-1 bg-gold-default mx-auto mb-6"></div>
          <p className="mt-4 text-lg text-gray-600">
            Respaldo jurídico especializado en las principales áreas del derecho,
            adaptado a las necesidades específicas de cada cliente
          </p>
        </motion.div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {specializedServices.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="hover-lift"
            >
              <div className="p-8 bg-white rounded-2xl shadow-sm border border-gray-100 h-full flex flex-col">
                <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center text-primary mb-6">
                  {service.icon}
                </div>
                <h3 className="text-xl font-serif font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {service.categories.map((category, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 text-sm text-primary bg-accent rounded-full"
                    >
                      {category}
                    </span>
                  ))}
                </div>
                <div className="mt-auto">
                  <Link to={service.path}>
                    <Button variant="outline" className="w-full">
                      Ver detalles
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecializedServices;
