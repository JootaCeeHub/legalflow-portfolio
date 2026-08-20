
import { motion } from "framer-motion";

const Timeline = () => {
  const milestones = [
    {
      year: "2016",
      title: "Fundación de LegalFlow",
      description: "Nacimos como una startup con la visión de digitalizar los servicios jurídicos tradicionales."
    },
    {
      year: "2018",
      title: "Expansión nacional",
      description: "Alcanzamos presencia en las principales ciudades de España y superamos los 1.000 clientes."
    },
    {
      year: "2020",
      title: "Lanzamiento de la plataforma digital",
      description: "Creamos nuestra plataforma integral de servicios jurídicos en línea."
    },
    {
      year: "2022",
      title: "Integración de IA",
      description: "Implementamos nuestro asistente legal basado en inteligencia artificial."
    },
    {
      year: "2024",
      title: "Reconocimiento internacional",
      description: "Recibimos el premio a la innovación jurídica y comenzamos nuestra expansión internacional."
    }
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
            Nuestra Historia
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Un viaje de innovación y compromiso con la excelencia jurídica digital
          </p>
        </motion.div>
        
        <div className="relative">
          {/* Línea vertical central */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary/20 rounded-full"></div>
          
          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className={`flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                <div className="md:w-1/2 p-4">
                  <div className={`p-6 rounded-xl premium-card ${index % 2 === 0 ? 'md:mr-12' : 'md:ml-12'}`}>
                    <div className="rounded-full w-12 h-12 bg-primary/10 flex items-center justify-center mb-4 text-primary font-serif font-bold">
                      {milestone.year}
                    </div>
                    <h3 className="text-xl font-serif font-semibold mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-gray-600">
                      {milestone.description}
                    </p>
                  </div>
                </div>
                
                {/* Punto en la línea del timeline */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-5 h-5 bg-primary rounded-full border-4 border-white shadow-md" 
                  style={{ top: `${index * 12 + 6}rem` }}>
                </div>
                
                <div className="md:w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
