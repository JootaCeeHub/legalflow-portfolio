
import { Gavel, FileText, Scale, Building, FileCheck, Users, Award, Shield, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ServiceHeader from "@/components/services/ServiceHeader";
import ServiceFeature from "@/components/services/ServiceFeature";
import ProfessionalCredentials from "@/components/services/ProfessionalCredentials";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const ServiciosEmpresariales = () => {
  const features = [
    {
      icon: <FileText className="w-5 h-5 text-primary" />,
      title: "Constitución de Sociedades",
      description: "Asesoramiento en la creación de todo tipo de sociedades mercantiles, incluyendo S.A., S.L., cooperativas y otras formas societarias."
    },
    {
      icon: <Building className="w-5 h-5 text-primary" />,
      title: "Licencias y Permisos",
      description: "Gestión integral de licencias comerciales, permisos municipales y autorizaciones administrativas para el desarrollo de actividades empresariales."
    },
    {
      icon: <FileCheck className="w-5 h-5 text-primary" />,
      title: "Contratos Mercantiles",
      description: "Elaboración y revisión de contratos comerciales, acuerdos de confidencialidad, contratos de distribución y franquicia."
    },
    {
      icon: <Scale className="w-5 h-5 text-primary" />,
      title: "Cumplimiento Normativo",
      description: "Análisis y adaptación de la actividad empresarial a los requisitos legales y regulatorios aplicables a su sector."
    },
    {
      icon: <Users className="w-5 h-5 text-primary" />,
      title: "Derecho Laboral",
      description: "Asesoramiento en contratación laboral, despidos, inspecciones de trabajo y negociación colectiva."
    }
  ];

  const credentials = [
    {
      title: "Certificación ISO 9001",
      description: "Sistema de gestión de calidad certificado para servicios jurídicos empresariales",
      icon: <Award className="w-5 h-5 text-primary" />
    },
    {
      title: "Cumplimiento RGPD",
      description: "Máximo nivel de protección de datos conforme a la legislación europea",
      icon: <Shield className="w-5 h-5 text-primary" />
    },
    {
      title: "Abogados Colegiados",
      description: "Equipo formado exclusivamente por profesionales colegiados con especialización",
      icon: <CheckCircle className="w-5 h-5 text-primary" />
    }
  ];

  const testimonials = [
    {
      quote: "El servicio de constitución de sociedades fue impecable. Nos ahorraron tiempo y trámites innecesarios.",
      author: "Carlos Martínez",
      position: "CEO, TechStartup SL",
      company: "TechStartup SL"
    },
    {
      quote: "La asesoría continua nos ha permitido anticiparnos a cambios regulatorios y evitar sanciones.",
      author: "Laura Sánchez",
      position: "Directora Legal",
      company: "Grupo Comercial Peninsular"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 py-12 max-w-7xl pt-20">
        <ServiceHeader 
          title="Servicios Empresariales"
          description="Soluciones jurídicas integrales para corporaciones, startups y PyMEs adaptadas a las necesidades específicas de su negocio."
          icon={<Gavel className="w-6 h-6 text-primary" />}
        />

        <div className="my-16">
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-2xl font-serif font-bold text-center mb-12"
          >
            Nuestros servicios para empresas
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

        <ProfessionalCredentials credentials={credentials} />

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="my-16"
        >
          <h2 className="text-2xl font-serif font-bold text-center mb-12">Lo que dicen nuestros clientes</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-xl shadow-sm border border-gray-100"
              >
                <div className="flex gap-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-gold-default" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                    </svg>
                  ))}
                </div>
                <blockquote className="text-lg italic mb-6">"{testimonial.quote}"</blockquote>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center mr-4">
                    <span className="text-lg font-medium text-gray-700">{testimonial.author.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="font-semibold">{testimonial.author}</p>
                    <p className="text-sm text-gray-600">{testimonial.position}, {testimonial.company}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="my-16 bg-accent/30 rounded-xl p-8 text-center"
        >
          <h3 className="text-2xl font-serif font-bold mb-4">¿Necesita asesoramiento empresarial personalizado?</h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Nuestro equipo de abogados especializados está disponible para analizar su situación específica y ofrecerle la mejor solución legal para su empresa.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button asChild size="lg">
              <Link to="/contacto">
                Solicitar consulta
              </Link>
            </Button>
            <Button variant="outline" size="lg">
              <Link to="/documentos">
                Ver documentos relacionados
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
};

export default ServiciosEmpresariales;
