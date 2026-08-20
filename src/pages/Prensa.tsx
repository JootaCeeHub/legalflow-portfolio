import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Newspaper, Download, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const releases = [
  { date: "12 Feb 2026", title: "LegalFlow alcanza los 50.000 usuarios activos", excerpt: "La plataforma de servicios legales digitales consolida su posición como líder en el mercado hispanohablante." },
  { date: "28 Ene 2026", title: "Lanzamiento del Asistente Legal con IA avanzada", excerpt: "Nueva funcionalidad que permite resolver consultas jurídicas complejas en tiempo real mediante inteligencia artificial." },
  { date: "15 Ene 2026", title: "Alianza estratégica con el Consejo General de la Abogacía", excerpt: "Acuerdo de colaboración para digitalizar y modernizar los servicios jurídicos en España." },
  { date: "5 Ene 2026", title: "LegalFlow cierra una ronda de financiación Serie B", excerpt: "La compañía levanta 15 millones de euros para expandir sus operaciones a Latinoamérica." },
];

const Prensa = () => (
  <div className="min-h-screen bg-background">
    <Helmet>
      <title>Sala de Prensa - LegalFlow</title>
      <meta name="description" content="Noticias, comunicados de prensa y recursos multimedia de LegalFlow." />
    </Helmet>
    <Navbar />
    <main className="pt-20">
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl font-serif font-bold text-foreground mb-4">Sala de Prensa</h1>
            <div className="w-20 h-1 bg-primary mx-auto mb-6" />
            <p className="text-lg text-muted-foreground">Últimas noticias, comunicados y recursos para medios de comunicación.</p>
            <div className="flex gap-4 justify-center mt-8">
              <Button variant="outline"><Download className="w-4 h-4 mr-2" />Kit de Prensa</Button>
              <Button variant="outline"><Mail className="w-4 h-4 mr-2" />Contacto de Prensa</Button>
            </div>
          </motion.div>
          <div className="space-y-6">
            {releases.map((r, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }} className="bg-card p-8 rounded-2xl border border-border flex flex-col md:flex-row gap-6 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 md:min-w-[140px]">
                  <Newspaper className="w-5 h-5 text-primary" />
                  <span className="text-sm text-muted-foreground whitespace-nowrap">{r.date}</span>
                </div>
                <div>
                  <h3 className="text-lg font-serif font-semibold text-foreground mb-2">{r.title}</h3>
                  <p className="text-muted-foreground">{r.excerpt}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Prensa;
