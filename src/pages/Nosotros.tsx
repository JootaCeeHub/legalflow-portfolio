
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TeamSection from "@/components/about/TeamSection";
import AboutHero from "@/components/about/AboutHero";
import MissionValues from "@/components/about/MissionValues";
import Timeline from "@/components/about/Timeline";

const Nosotros = () => {
  return (
    <>
      <Helmet>
        <title>Sobre Nosotros | LegalFlow - Plataforma Jurídica Digital</title>
        <meta name="description" content="Conozca la historia, misión y equipo detrás de LegalFlow, su socio en soluciones jurídicas digitales innovadoras para particulares y empresas." />
        <meta name="keywords" content="LegalFlow, equipo legal, firma jurídica, servicios legales, historia LegalFlow, valores empresa jurídica, abogados digitales" />
        <meta property="og:title" content="Sobre Nosotros | LegalFlow" />
        <meta property="og:description" content="Conozca la historia, misión y equipo detrás de LegalFlow, su socio en soluciones jurídicas digitales." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://legalflow.com/nosotros" />
        <meta property="og:image" content="/og-about.jpg" />
        <link rel="canonical" href="https://legalflow.com/nosotros" />
      </Helmet>
      
      <Navbar />
      
      <main className="pt-20 bg-background">
        <AboutHero />
        <MissionValues />
        <Timeline />
        <TeamSection />
      </main>
      
      <Footer />
    </>
  );
};

export default Nosotros;
