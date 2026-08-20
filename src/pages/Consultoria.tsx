
import { motion } from "framer-motion";
import { Scale, MessageSquare, CalendarDays, FileText, Users, Award, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import ServiceHeader from "@/components/services/ServiceHeader";
import { Link } from "react-router-dom";

const Consultoria = () => {
  const services = [
    {
      icon: <Scale className="w-6 h-6 text-primary" />,
      title: "Asesoría Legal General",
      description: "Consultas sobre cualquier aspecto legal de tu negocio o situación personal",
      price: "Desde €99/hora",
      features: ["Respuestas a consultas jurídicas", "Revisión preliminar de documentos", "Orientación legal personalizada"]
    },
    {
      icon: <MessageSquare className="w-6 h-6 text-primary" />,
      title: "Consultas Online",
      description: "Videollamadas y chat con abogados especializados",
      price: "Desde €59/consulta",
      features: ["Consultas ilimitadas de 30 minutos", "Plataforma segura y confidencial", "Selección de especialistas"]
    },
    {
      icon: <CalendarDays className="w-6 h-6 text-primary" />,
      title: "Consultoría Mensual",
      description: "Servicio continuo de asesoría legal para empresas",
      price: "Desde €299/mes",
      features: ["Asesoramiento legal continuo", "Acceso prioritario 24/7", "Asignación de abogado personal"]
    },
    {
      icon: <FileText className="w-6 h-6 text-primary" />,
      title: "Revisión de Documentos",
      description: "Análisis y revisión de contratos y documentos legales",
      price: "Desde €149/documento",
      features: ["Análisis exhaustivo", "Sugerencias de modificación", "Informe detallado"]
    }
  ];

  const specialists = [
    {
      name: "María Rodríguez",
      specialty: "Derecho Mercantil",
      image: "https://images.unsplash.com/photo-1598257006458-087169a1f08d?w=400&q=80",
      description: "Especialista en asesoramiento a startups y empresas tecnológicas."
    },
    {
      name: "Carlos Méndez",
      specialty: "Derecho Laboral",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
      description: "Experto en relaciones laborales y negociación colectiva con 15 años de experiencia."
    },
    {
      name: "Ana Martín",
      specialty: "Propiedad Intelectual",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
      description: "Especializada en protección de marcas y derechos de autor en entornos digitales."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-20">
        <ServiceHeader
          title="Consultoría Legal"
          description="Asesoramiento jurídico personalizado para particulares y empresas, con acceso a abogados especializados en diversas áreas del derecho para resolver cualquier situación legal que se presente."
          icon={<Scale className="w-6 h-6 text-primary" />}
        />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16"
        >
          <h2 className="text-2xl font-serif font-bold text-center mb-12">Nuestros Servicios de Consultoría</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      {service.icon}
                    </div>
                    <CardTitle>{service.title}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-gray-600">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary/70"></div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter className="flex justify-between items-center border-t pt-4">
                    <span className="font-medium text-primary">{service.price}</span>
                    <Button>Solicitar</Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="my-20 bg-accent/30 py-16 px-8 rounded-xl text-center"
        >
          <h2 className="text-2xl font-serif font-bold mb-4">¿Necesita una consulta urgente?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Nuestro equipo de abogados está disponible para atender consultas urgentes en un plazo máximo de 2 horas.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" className="gap-2">
              <MessageSquare className="w-5 h-5" /> 
              Consulta Urgente
            </Button>
            <Button variant="outline" size="lg">
              <CalendarDays className="w-5 h-5 mr-2" /> 
              Agendar para Después
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="my-20"
        >
          <h2 className="text-2xl font-serif font-bold text-center mb-4">Nuestros Especialistas</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Contamos con un equipo de abogados especializados en diferentes áreas del derecho para ofrecerle la mejor asesoría legal.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {specialists.map((specialist, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100"
              >
                <div className="aspect-[4/3] relative">
                  <img 
                    src={specialist.image} 
                    alt={specialist.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold">{specialist.name}</h3>
                  <p className="text-primary font-medium text-sm mb-3">{specialist.specialty}</p>
                  <p className="text-gray-600 mb-4">{specialist.description}</p>
                  <Button variant="outline" className="w-full group">
                    Ver perfil completo
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/directorio">
              <Button variant="outline">
                Ver todos los especialistas
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <Card className="p-8 border-gold-light">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="md:w-2/3">
                <CardHeader className="p-0">
                  <CardTitle className="text-2xl font-serif mb-2">Programa de Consultoría Empresarial</CardTitle>
                  <CardDescription className="text-base">
                    Soluciones jurídicas integrales para negocios de todos los tamaños.
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-0 py-4">
                  <p className="text-gray-600 mb-4">
                    Nuestro programa de consultoría empresarial ofrece un enfoque preventivo que permite anticipar y minimizar riesgos legales, optimizando la operación de su negocio.
                  </p>
                  <div className="flex flex-wrap gap-3 mb-4">
                    <span className="px-3 py-1 bg-accent text-primary rounded-full text-sm">Auditorías legales</span>
                    <span className="px-3 py-1 bg-accent text-primary rounded-full text-sm">Compliance</span>
                    <span className="px-3 py-1 bg-accent text-primary rounded-full text-sm">Protección de datos</span>
                    <span className="px-3 py-1 bg-accent text-primary rounded-full text-sm">Contratos</span>
                  </div>
                </CardContent>
                <CardFooter className="p-0 pt-4">
                  <Button size="lg">Solicitar información</Button>
                </CardFooter>
              </div>
              <div className="md:w-1/3 flex justify-center">
                <div className="w-32 h-32 rounded-full bg-gold-light/20 flex items-center justify-center">
                  <Award className="w-16 h-16 text-gold-dark" />
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
};

export default Consultoria;
