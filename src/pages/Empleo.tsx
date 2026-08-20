import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Briefcase, MapPin, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const jobs = [
  { title: "Abogado/a Senior - Derecho Mercantil", location: "Madrid", type: "Tiempo completo", department: "Legal" },
  { title: "Desarrollador/a Full Stack", location: "Remoto", type: "Tiempo completo", department: "Tecnología" },
  { title: "Diseñador/a UX/UI", location: "Barcelona", type: "Tiempo completo", department: "Producto" },
  { title: "Especialista en Marketing Digital", location: "Madrid", type: "Tiempo completo", department: "Marketing" },
  { title: "Analista de Datos", location: "Remoto", type: "Tiempo parcial", department: "Tecnología" },
];

const Empleo = () => (
  <div className="min-h-screen bg-background">
    <Helmet>
      <title>Trabaja con Nosotros - LegalFlow</title>
      <meta name="description" content="Únete al equipo de LegalFlow. Descubre nuestras ofertas de empleo y forma parte de la transformación legal digital." />
    </Helmet>
    <Navbar />
    <main className="pt-20">
      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl font-serif font-bold text-foreground mb-4">Trabaja con Nosotros</h1>
            <div className="w-20 h-1 bg-primary mx-auto mb-6" />
            <p className="text-lg text-muted-foreground">Únete a un equipo apasionado por transformar el acceso a la justicia a través de la tecnología.</p>
          </motion.div>
          <div className="space-y-4">
            {jobs.map((job, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} viewport={{ once: true }} className="bg-card p-6 rounded-xl border border-border flex flex-col md:flex-row md:items-center justify-between gap-4 hover:shadow-md transition-shadow group">
                <div>
                  <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">{job.department}</span>
                  <h3 className="text-lg font-semibold text-foreground mt-2 group-hover:text-primary transition-colors">{job.title}</h3>
                  <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{job.location}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{job.type}</span>
                  </div>
                </div>
                <Button variant="outline" size="sm">Ver oferta <ArrowRight className="w-3.5 h-3.5 ml-1" /></Button>
              </motion.div>
            ))}
          </div>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mt-16 bg-card p-8 rounded-2xl border border-border">
            <h3 className="text-xl font-serif font-semibold text-foreground mb-3">¿No encuentras tu puesto ideal?</h3>
            <p className="text-muted-foreground mb-6">Envíanos tu candidatura espontánea y te contactaremos cuando surja una oportunidad acorde a tu perfil.</p>
            <Button asChild><Link to="/contacto">Enviar candidatura</Link></Button>
          </motion.div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Empleo;
