
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    content: "La plataforma ha revolucionado nuestra gestión legal. Los trámites que antes nos tomaban semanas ahora se completan en días. El servicio de asistente legal IA ha sido especialmente útil para resolver consultas rápidas.",
    author: "Carolina Martínez",
    role: "Directora Jurídica, Grupo Empresarial",
    rating: 5
  },
  {
    id: 2,
    content: "Como abogado independiente, esta herramienta ha transformado mi práctica profesional. La gestión documental y firma digital me permiten ofrecer un servicio más ágil a mis clientes sin comprometer la calidad.",
    author: "Miguel Sánchez",
    role: "Abogado especialista en Derecho Mercantil",
    rating: 5
  },
  {
    id: 3,
    content: "Excelente experiencia con el servicio de consultoría personalizada. Los especialistas realmente entienden nuestras necesidades y ofrecen soluciones prácticas adaptadas a nuestro sector.",
    author: "Laura Gómez",
    role: "CEO, Startup Tecnológica",
    rating: 4
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-accent/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <h2 className="text-3xl font-serif font-bold text-gray-900 sm:text-4xl mb-4">
            Testimonios
          </h2>
          <div className="w-20 h-1 bg-gold-default mx-auto mb-6"></div>
          <p className="mt-4 text-lg text-gray-600">
            Descubra por qué profesionales y organizaciones confían en nuestros servicios jurídicos
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative"
            >
              <div className="absolute top-0 right-0 transform translate-x-2 -translate-y-2 bg-accent w-12 h-12 rounded-full flex items-center justify-center">
                <span className="text-primary font-semibold">{testimonial.rating}</span>
              </div>
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < testimonial.rating ? "text-gold-dark fill-gold-dark" : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <blockquote className="text-gray-700 mb-6 italic">
                "{testimonial.content}"
              </blockquote>
              <div className="border-t border-gray-100 pt-4">
                <p className="font-medium text-gray-900">{testimonial.author}</p>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
