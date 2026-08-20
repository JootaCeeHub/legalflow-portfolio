import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Briefcase, Award, Users, BookOpen, CheckCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Profesionales = () => {
  const benefits = [
    {
      icon: <Briefcase className="w-6 h-6" />,
      title: "Gestión de Clientes",
      description: "Herramientas avanzadas para administrar su cartera de clientes, expedientes y comunicaciones desde una plataforma centralizada."
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Visibilidad Profesional",
      description: "Perfil verificado en nuestro directorio legal con valoraciones de clientes y especialidades destacadas."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Red de Colaboración",
      description: "Conecte con otros profesionales del derecho para compartir conocimiento y derivar casos especializados."
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Formación Continua",
      description: "Acceso a webinars, artículos especializados y actualizaciones legislativas relevantes para su práctica."
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Para Profesionales - LegalFlow</title>
        <meta name="description" content="Herramientas y soluciones diseñadas para profesionales del derecho. Gestione su práctica legal de forma eficiente." />
      </Helmet>
      <Navbar />
      <main className="pt-20">
        <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto mb-16">
              <h1 className="text-4xl font-serif font-bold text-foreground mb-4">Soluciones para Profesionales del Derecho</h1>
              <div className="w-20 h-1 bg-primary mx-auto mb-6" />
              <p className="text-lg text-muted-foreground">Optimice su práctica legal con herramientas diseñadas específicamente para abogados, notarios y asesores jurídicos.</p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {benefits.map((benefit, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }} className="bg-card p-8 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6">{benefit.icon}</div>
                  <h3 className="text-xl font-serif font-semibold text-foreground mb-3">{benefit.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mt-16">
              <Button asChild size="lg"><Link to="/contacto">Solicitar acceso profesional <ArrowRight className="w-4 h-4 ml-2" /></Link></Button>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Profesionales;
