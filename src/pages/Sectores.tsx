import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Building2, Landmark, Heart, ShoppingCart, Cpu, Plane, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const sectors = [
  { icon: <Cpu className="w-6 h-6" />, title: "Tecnología", description: "Protección de software, datos personales, contratos SaaS y cumplimiento digital." },
  { icon: <Building2 className="w-6 h-6" />, title: "Inmobiliario", description: "Compraventa, arrendamientos, urbanismo y gestión de activos inmobiliarios." },
  { icon: <Heart className="w-6 h-6" />, title: "Salud", description: "Normativa sanitaria, responsabilidad médica y protección de datos clínicos." },
  { icon: <ShoppingCart className="w-6 h-6" />, title: "Comercio", description: "Franquicias, distribución, comercio electrónico y protección al consumidor." },
  { icon: <Landmark className="w-6 h-6" />, title: "Financiero", description: "Regulación bancaria, fintech, seguros y cumplimiento normativo financiero." },
  { icon: <Plane className="w-6 h-6" />, title: "Turismo", description: "Licencias turísticas, reclamaciones de viajeros y normativa hostelera." },
];

const Sectores = () => (
  <div className="min-h-screen bg-background">
    <Helmet>
      <title>Sectores Específicos - LegalFlow</title>
      <meta name="description" content="Soluciones legales especializadas por sector: tecnología, inmobiliario, salud, comercio, financiero y turismo." />
    </Helmet>
    <Navbar />
    <main className="pt-20">
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl font-serif font-bold text-foreground mb-4">Especialización por Sector</h1>
            <div className="w-20 h-1 bg-primary mx-auto mb-6" />
            <p className="text-lg text-muted-foreground">Cada industria tiene sus propios desafíos legales. Nuestros equipos especializados conocen las particularidades de su sector.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sectors.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }} className="bg-card p-8 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6">{s.icon}</div>
                <h3 className="text-xl font-serif font-semibold text-foreground mb-3">{s.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{s.description}</p>
              </motion.div>
            ))}
          </div>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mt-16">
            <Button asChild size="lg"><Link to="/contacto">Consultar para su sector <ArrowRight className="w-4 h-4 ml-2" /></Link></Button>
          </motion.div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Sectores;
