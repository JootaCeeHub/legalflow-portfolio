
import { motion } from "framer-motion";
import { Award, Star, Users, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const MissionValues = () => {
  const values = [
    {
      icon: <Star className="w-6 h-6 text-primary" />,
      title: "Excelencia",
      description: "Nos comprometemos con los más altos estándares de calidad en todos los servicios que ofrecemos."
    },
    {
      icon: <Users className="w-6 h-6 text-primary" />,
      title: "Colaboración",
      description: "Trabajamos juntos con nuestros clientes y entre nosotros para lograr los mejores resultados."
    },
    {
      icon: <Award className="w-6 h-6 text-primary" />,
      title: "Integridad",
      description: "Actuamos con honestidad y transparencia, manteniendo los más altos estándares éticos."
    },
    {
      icon: <Globe className="w-6 h-6 text-primary" />,
      title: "Innovación",
      description: "Buscamos constantemente nuevas maneras de mejorar nuestros servicios y procesos."
    }
  ];

  return (
    <section className="bg-gray-50 py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-6">
              Nuestra Misión y Visión
            </h2>
            
            <div className="mb-8">
              <h3 className="text-xl font-serif font-semibold mb-3">Misión</h3>
              <p className="text-gray-600 mb-6">
                Democratizar el acceso a servicios jurídicos de calidad mediante soluciones digitales innovadoras y centradas en el cliente, eliminando barreras tradicionales y haciendo que el derecho sea más comprensible, accesible y eficiente para todos.
              </p>
              
              <h3 className="text-xl font-serif font-semibold mb-3">Visión</h3>
              <p className="text-gray-600">
                Ser líderes globales en la transformación digital del sector jurídico, creando un ecosistema donde la tecnología y el conocimiento legal se integren perfectamente para ofrecer experiencias legales excepcionales, accesibles y personalizadas.
              </p>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-6">
              Nuestros Valores
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 * (index + 1) }}
                >
                  <Card className="h-full bg-white hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center mb-4">
                        {value.icon}
                      </div>
                      <h3 className="text-lg font-serif font-semibold mb-2">{value.title}</h3>
                      <p className="text-gray-600">{value.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MissionValues;
