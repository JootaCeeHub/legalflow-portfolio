
import { motion } from "framer-motion";
import { UserRound, Star, GlobeLock, BriefcaseIcon } from "lucide-react";

const TeamSection = () => {
  const executives = [
    {
      name: "Elena Martínez",
      role: "CEO y Fundadora",
      image: "/placeholder.svg",
      description: "Abogada con más de 15 años de experiencia en derecho mercantil y tecnológico. Visionaria de la transformación digital del sector legal.",
      icon: <BriefcaseIcon className="w-4 h-4" />
    },
    {
      name: "Carlos Rodríguez",
      role: "Director Jurídico",
      image: "/placeholder.svg",
      description: "Especialista en derecho digital con amplia experiencia en asesoría a startups y grandes corporaciones del sector tecnológico.",
      icon: <GlobeLock className="w-4 h-4" />
    },
    {
      name: "Laura Sánchez",
      role: "CTO",
      image: "/placeholder.svg",
      description: "Ingeniera informática con especialización en IA y blockchain, lidera la innovación tecnológica de nuestras plataformas.",
      icon: <Star className="w-4 h-4" />
    },
    {
      name: "Miguel Torres",
      role: "Director de Operaciones",
      image: "/placeholder.svg",
      description: "Experto en optimización de procesos y experiencia de cliente, con enfoque en hacer los servicios legales más accesibles.",
      icon: <UserRound className="w-4 h-4" />
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
            Nuestro Equipo Directivo
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Profesionales comprometidos con la innovación y la excelencia en el sector legal
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {executives.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="hover-lift"
            >
              <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all">
                <div className="aspect-w-3 aspect-h-4 bg-accent/20">
                  <img 
                    src={member.image} 
                    alt={`Foto de ${member.name}`}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      {member.icon}
                    </span>
                    <span className="text-sm font-medium text-primary">
                      {member.role}
                    </span>
                  </div>
                  <h3 className="text-xl font-serif font-semibold mb-2">{member.name}</h3>
                  <p className="text-gray-600 text-sm">{member.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-16"
        >
          <p className="text-lg text-gray-600 mb-6 max-w-3xl mx-auto">
            Nuestro equipo está compuesto por más de 50 profesionales especializados en diferentes áreas del derecho y la tecnología, unidos por la misión de transformar la experiencia jurídica digital.
          </p>
          
          <div className="flex flex-wrap justify-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary"></div>
              <span className="text-gray-600">20 Abogados</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gold-DEFAULT"></div>
              <span className="text-gray-600">15 Desarrolladores</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-accent"></div>
              <span className="text-gray-600">10 Especialistas en UX</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary/50"></div>
              <span className="text-gray-600">5 Expertos en IA</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TeamSection;
