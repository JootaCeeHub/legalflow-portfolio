
import { Book, FileText, Users, Scale, Home, Heart } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ServiceHeader from "@/components/services/ServiceHeader";
import ServiceFeature from "@/components/services/ServiceFeature";

const TramitesCiviles = () => {
  const features = [
    {
      icon: <FileText className="w-5 h-5 text-primary" />,
      title: "Testamentos y Herencias",
      description: "Elaboración de testamentos, tramitación de herencias y asesoramiento en planificación sucesoria para proteger su patrimonio."
    },
    {
      icon: <Users className="w-5 h-5 text-primary" />,
      title: "Poderes Notariales",
      description: "Preparación y gestión de todo tipo de poderes notariales, autorizaciones y representaciones legales."
    },
    {
      icon: <Scale className="w-5 h-5 text-primary" />,
      title: "Actas Notariales",
      description: "Tramitación de actas de manifestación, presencia, notoriedad y otras certificaciones notariales para constatar hechos."
    },
    {
      icon: <Home className="w-5 h-5 text-primary" />,
      title: "Asuntos Inmobiliarios",
      description: "Compraventas, arrendamientos, división de propiedad horizontal y todo tipo de documentación relacionada con bienes inmuebles."
    },
    {
      icon: <Heart className="w-5 h-5 text-primary" />,
      title: "Derecho de Familia",
      description: "Convenios reguladores, separaciones, divorcios, regímenes económicos matrimoniales y capitulaciones matrimoniales."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      <ServiceHeader 
        title="Trámites Civiles"
        description="Gestión especializada para particulares en todos los ámbitos del derecho civil, ofreciendo soluciones adaptadas a sus necesidades personales y familiares."
        icon={<Book className="w-6 h-6 text-primary" />}
      />

      <div className="my-16">
        <motion.h2 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-2xl font-serif font-bold text-center mb-12"
        >
          Servicios para particulares
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <ServiceFeature 
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="my-16 bg-accent/30 rounded-xl p-8 text-center"
      >
        <h3 className="text-2xl font-serif font-bold mb-4">¿Necesita ayuda con algún trámite civil?</h3>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          Nuestros especialistas en derecho civil pueden ayudarle con cualquier gestión o trámite que necesite realizar, ofreciéndole un servicio personalizado y eficiente.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Button asChild>
            <Link to="/contacto">
              Solicitar información
            </Link>
          </Button>
          <Button variant="outline">
            <Link to="/tramites">
              Ver todos los trámites
            </Link>
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default TramitesCiviles;
