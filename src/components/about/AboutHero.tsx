
import { motion } from "framer-motion";
import { Building } from "lucide-react";

const AboutHero = () => {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      {/* Fondo decorativo */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary/5" />
        <div className="absolute top-60 -left-20 w-60 h-60 rounded-full bg-gold-light/20" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto"
        >
          <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
            <Building className="w-8 h-8 text-primary" />
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-gray-900 mb-6">
            Transformando la experiencia jurídica digital
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            En LegalFlow, combinamos la excelencia legal con tecnología de vanguardia para hacer que los servicios jurídicos sean más accesibles, transparentes y eficientes para nuestros clientes.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <span className="px-4 py-2 bg-primary/5 rounded-full text-primary font-medium text-sm">
              Fundada en 2016
            </span>
            <span className="px-4 py-2 bg-primary/5 rounded-full text-primary font-medium text-sm">
              +50 profesionales
            </span>
            <span className="px-4 py-2 bg-primary/5 rounded-full text-primary font-medium text-sm">
              +10.000 clientes satisfechos
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutHero;
