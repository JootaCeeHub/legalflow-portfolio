
import { motion } from "framer-motion";
import { Shield, Lock, FileCheck, AlertTriangle } from "lucide-react";
import Navbar from "@/components/Navbar";

const Seguridad = () => {
  const securityFeatures = [
    {
      icon: Shield,
      title: "Protección de Datos",
      description: "Cumplimiento con regulaciones de protección de datos personales"
    },
    {
      icon: Lock,
      title: "Encriptación",
      description: "Seguridad de documentos mediante encriptación de última generación"
    },
    {
      icon: FileCheck,
      title: "Verificación",
      description: "Sistema de verificación de identidad y documentos"
    },
    {
      icon: AlertTriangle,
      title: "Alertas",
      description: "Sistema de alertas y notificaciones de seguridad"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-bold text-gray-900">Centro de Seguridad</h1>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {securityFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-sm space-y-4"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{feature.title}</h3>
                <p className="text-gray-500">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Seguridad;
