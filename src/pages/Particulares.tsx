import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Shield, FileText, MessageSquare, Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Particulares = () => {
  const services = [
    { icon: <Shield className="w-6 h-6" />, title: "Protección Legal", description: "Asesoramiento en derechos del consumidor, reclamaciones y protección de sus intereses personales." },
    { icon: <FileText className="w-6 h-6" />, title: "Trámites Personales", description: "Gestión de herencias, testamentos, poderes notariales y documentos legales personales." },
    { icon: <MessageSquare className="w-6 h-6" />, title: "Consultas Rápidas", description: "Resuelva sus dudas legales de forma inmediata con nuestro asistente de inteligencia artificial." },
    { icon: <Clock className="w-6 h-6" />, title: "Seguimiento 24/7", description: "Consulte el estado de sus trámites y gestiones en cualquier momento desde cualquier dispositivo." },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Para Particulares - LegalFlow</title>
        <meta name="description" content="Servicios legales accesibles y transparentes para particulares. Resuelva sus necesidades jurídicas de forma sencilla." />
      </Helmet>
      <Navbar />
      <main className="pt-20">
        <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto mb-16">
              <h1 className="text-4xl font-serif font-bold text-foreground mb-4">Servicios Legales para Particulares</h1>
              <div className="w-20 h-1 bg-primary mx-auto mb-6" />
              <p className="text-lg text-muted-foreground">Soluciones jurídicas accesibles, transparentes y personalizadas para proteger sus derechos e intereses.</p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((s, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }} className="bg-card p-8 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6">{s.icon}</div>
                  <h3 className="text-xl font-serif font-semibold text-foreground mb-3">{s.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{s.description}</p>
                </motion.div>
              ))}
            </div>
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mt-16">
              <Button asChild size="lg"><Link to="/contacto">Consultar ahora <ArrowRight className="w-4 h-4 ml-2" /></Link></Button>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Particulares;
