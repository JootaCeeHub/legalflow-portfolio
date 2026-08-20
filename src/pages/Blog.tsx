import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const posts = [
  { title: "Novedades en la Ley de Protección de Datos 2026", category: "Legislación", date: "15 Feb 2026", readTime: "5 min", excerpt: "Analizamos los cambios más relevantes en la normativa de protección de datos y cómo afectan a empresas y particulares." },
  { title: "Guía completa para constituir una sociedad limitada", category: "Empresas", date: "10 Feb 2026", readTime: "8 min", excerpt: "Todo lo que necesita saber sobre los requisitos, costes y plazos para crear una SL en España." },
  { title: "Derechos del consumidor en compras online", category: "Consumo", date: "5 Feb 2026", readTime: "4 min", excerpt: "Conozca sus derechos al realizar compras por internet: devoluciones, garantías y reclamaciones." },
  { title: "Cómo proteger su marca: registro y defensa", category: "Propiedad Intelectual", date: "1 Feb 2026", readTime: "6 min", excerpt: "Pasos esenciales para registrar su marca y estrategias para defenderla frente a infracciones." },
  { title: "Implicaciones legales de la inteligencia artificial", category: "Tecnología", date: "28 Ene 2026", readTime: "7 min", excerpt: "El marco regulatorio europeo de la IA y su impacto en empresas que desarrollan o utilizan sistemas de IA." },
  { title: "Claves para un contrato de arrendamiento seguro", category: "Inmobiliario", date: "22 Ene 2026", readTime: "5 min", excerpt: "Elementos esenciales que debe incluir en su contrato de alquiler para proteger sus derechos." },
];

const Blog = () => (
  <div className="min-h-screen bg-background">
    <Helmet>
      <title>Blog Legal - LegalFlow</title>
      <meta name="description" content="Artículos, guías y análisis sobre legislación, derecho empresarial, propiedad intelectual y más." />
    </Helmet>
    <Navbar />
    <main className="pt-20">
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl font-serif font-bold text-foreground mb-4">Blog Legal</h1>
            <div className="w-20 h-1 bg-primary mx-auto mb-6" />
            <p className="text-lg text-muted-foreground">Artículos, guías y análisis de nuestro equipo de expertos para mantenerle informado sobre las últimas novedades jurídicas.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, i) => (
              <motion.article key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }} className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-md transition-shadow group">
                <div className="h-48 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                  <span className="text-sm font-medium text-primary bg-primary/10 px-4 py-1.5 rounded-full">{post.category}</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{post.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{post.readTime}</span>
                  </div>
                  <h3 className="text-lg font-serif font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">{post.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{post.excerpt}</p>
                  <span className="text-primary text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">Leer más <ArrowRight className="w-3.5 h-3.5" /></span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Blog;
