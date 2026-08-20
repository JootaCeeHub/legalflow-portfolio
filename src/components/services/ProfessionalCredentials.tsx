
import { motion } from "framer-motion";
import { Award, Shield, CheckCircle } from "lucide-react";

interface Credential {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface ProfessionalCredentialsProps {
  title?: string;
  description?: string;
  credentials: Credential[];
}

const ProfessionalCredentials = ({ 
  title = "Garantía Profesional", 
  description = "Nuestro compromiso con la excelencia se refleja en nuestras certificaciones y reconocimientos",
  credentials 
}: ProfessionalCredentialsProps) => {
  return (
    <div className="py-12">
      <div className="text-center mb-12">
        <h2 className="text-2xl font-serif font-bold mb-4">{title}</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">{description}</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {credentials.map((credential, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex flex-col"
          >
            <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center mb-4">
              {credential.icon}
            </div>
            <h3 className="text-lg font-semibold mb-2">{credential.title}</h3>
            <p className="text-gray-600">{credential.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ProfessionalCredentials;
