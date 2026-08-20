
import { motion } from "framer-motion";
import { useEffect } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import ContactForm from "@/components/contacto/ContactForm";
import ContactInfo from "@/components/contacto/ContactInfo";
import ContactMap from "@/components/contacto/ContactMap";

const Contacto = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Contacto - LegalFlow";
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        {/* Header de Contacto */}
        <section className="bg-gradient-to-b from-primary/10 to-white pt-36 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-3xl mx-auto"
            >
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
                Contáctenos
              </h1>
              <div className="w-20 h-1 bg-gold-default mx-auto mb-6"></div>
              <p className="text-lg text-gray-600 mb-8">
                Estamos aquí para responder a todas sus consultas y brindarle la asistencia legal que necesita
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contenido principal */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              
              {/* Formulario de contacto */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="order-2 lg:order-1"
              >
                <ContactForm />
              </motion.div>
              
              {/* Información de contacto */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="order-1 lg:order-2"
              >
                <ContactInfo />
                
                {/* Mapa */}
                <div className="mt-8">
                  <ContactMap />
                </div>
              </motion.div>
            </div>
          </div>
        </section>
        
        {/* FAQ rápidas */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">
                Preguntas Frecuentes
              </h2>
              <p className="text-lg text-gray-600">
                Respuestas rápidas a consultas comunes
              </p>
            </motion.div>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  question: "¿Cuánto tardará la respuesta?",
                  answer: "Nos comprometemos a responder todas las consultas en un plazo máximo de 24 horas hábiles."
                },
                {
                  question: "¿Ofrecen consultas gratuitas?",
                  answer: "Sí, ofrecemos una primera consulta sin costo para evaluar su caso y brindarle orientación inicial."
                },
                {
                  question: "¿Trabajan con empresas y particulares?",
                  answer: "Efectivamente, nuestros servicios están disponibles tanto para empresas de cualquier tamaño como para particulares."
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full border-gray-200/80 shadow-sm hover:shadow elegant-shadow p-6">
                    <h3 className="text-xl font-medium text-primary mb-3">
                      {item.question}
                    </h3>
                    <p className="text-gray-600">
                      {item.answer}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Contacto;
