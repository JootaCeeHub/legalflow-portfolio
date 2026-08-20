
import { motion } from "framer-motion";
import { Settings } from "lucide-react";

const ConfiguracionHeader = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mb-8"
    >
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
          <Settings className="w-5 h-5 text-primary" />
        </div>
        <h1 className="text-3xl font-serif font-bold text-gray-900">Configuración</h1>
      </div>
      <p className="text-lg text-gray-600 mt-3 pl-1">
        Personaliza tu experiencia en la plataforma ajustando las opciones según tus preferencias
      </p>
      <div className="w-20 h-1 bg-primary/20 mt-4 mb-2"></div>
    </motion.div>
  );
};

export default ConfiguracionHeader;
