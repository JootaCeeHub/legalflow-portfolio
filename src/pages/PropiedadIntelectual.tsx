
import { Award, BookOpen, Copyright, FileType, Lock, Lightbulb } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ServiceHeader from "@/components/services/ServiceHeader";
import ServiceFeature from "@/components/services/ServiceFeature";

const PropiedadIntelectual = () => {
  const features = [
    {
      icon: <Copyright className="w-5 h-5 text-primary" />,
      title: "Registro de Marcas",
      description: "Protección de marcas, nombres comerciales y signos distintivos a nivel nacional e internacional."
    },
    {
      icon: <Lightbulb className="w-5 h-5 text-primary" />,
      title: "Patentes y Modelos",
      description: "Gestión del registro de patentes, modelos de utilidad y diseños industriales para proteger sus innovaciones."
    },
    {
      icon: <BookOpen className="w-5 h-5 text-primary" />,
      title: "Derechos de Autor",
      description: "Protección de obras literarias, artísticas, musicales, programas informáticos y contenido digital."
    },
    {
      icon: <FileType className="w-5 h-5 text-primary" />,
      title: "Licencias y Cesiones",
      description: "Elaboración de contratos de licencia, cesión y explotación de derechos de propiedad intelectual."
    },
    {
      icon: <Lock className="w-5 h-5 text-primary" />,
      title: "Defensa Legal",
      description: "Representación jurídica en conflictos de propiedad intelectual e industrial, incluyendo acciones por infracción."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      <ServiceHeader 
        title="Propiedad Intelectual"
        description="Protección completa para sus creaciones, innovaciones y activos intangibles en un mundo donde la propiedad intelectual constituye un valor esencial para personas y empresas."
        icon={<Award className="w-6 h-6 text-primary" />}
      />

      <div className="my-16">
        <motion.h2 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-2xl font-serif font-bold text-center mb-12"
        >
          Servicios de protección intelectual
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
        <h3 className="text-2xl font-serif font-bold mb-4">¿Necesita proteger su propiedad intelectual?</h3>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          Contamos con un equipo especializado en propiedad intelectual e industrial que le ayudará a proteger sus creaciones e innovaciones de manera efectiva.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Button asChild>
            <Link to="/contacto">
              Solicitar asesoramiento
            </Link>
          </Button>
          <Button variant="outline">
            <Link to="/documentos">
              Ver documentación legal
            </Link>
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default PropiedadIntelectual;
