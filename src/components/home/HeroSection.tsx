
import { motion } from "framer-motion";
import { ArrowRight, Search, Scale } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-accent/70 to-white/20 -z-10"></div>
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-gold-light/20 rounded-full blur-3xl -z-10"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center rounded-full border border-gray-200 bg-white px-4 py-2 mb-8"
          >
            <Scale className="w-4 h-4 text-gold-dark mr-2" />
            <span className="text-sm font-medium text-gray-700">Soluciones legales avanzadas</span>
          </motion.div>
            
          <h1 className="text-4xl font-serif font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="block mb-2"
            >
              Plataforma integral de
            </motion.span>
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="block text-primary"
            >
              Servicios Jurídicos Digitales
            </motion.span>
          </h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-8 max-w-2xl mx-auto text-lg text-gray-600 sm:text-xl"
          >
            Optimice su gestión legal con tecnología avanzada. Acceda a herramientas digitales, asesoramiento especializado y soluciones personalizadas para cada necesidad jurídica.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-10 max-w-xl mx-auto"
          >
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="px-8 py-6 text-base font-medium bg-primary hover:bg-primary/90">
                Explorar Servicios
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button variant="outline" size="lg" className="px-8 py-6 text-base font-medium">
                Conocer más
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
      
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="max-w-4xl mx-auto mt-16 relative z-10 px-4"
      >
        <div className="bg-white shadow-lg rounded-2xl p-4 sm:p-6 border border-gray-100">
          <div className="text-center mb-6">
            <h3 className="text-lg font-serif font-medium text-gray-900">¿Qué servicio está buscando?</h3>
            <p className="text-sm text-gray-500">Encuentre rápidamente la solución que necesita</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Búsqueda de servicios o trámites..."
                className="pl-10 h-12 border-gray-200"
              />
            </div>
            <Button size="lg" className="h-12 px-8 whitespace-nowrap bg-primary hover:bg-primary/90">
              Buscar
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
