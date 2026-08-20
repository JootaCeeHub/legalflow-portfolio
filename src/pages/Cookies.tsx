import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Cookies = () => (
  <div className="min-h-screen bg-background">
    <Helmet>
      <title>Política de Cookies - LegalFlow</title>
      <meta name="description" content="Información sobre el uso de cookies en la plataforma LegalFlow." />
    </Helmet>
    <Navbar />
    <main className="pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl font-serif font-bold text-foreground mb-8">Política de Cookies</h1>
        <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
          <p className="text-sm text-muted-foreground">Última actualización: 1 de enero de 2026</p>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">1. ¿Qué son las Cookies?</h2>
            <p>Las cookies son pequeños archivos de texto que se almacenan en su dispositivo cuando visita un sitio web. Nos permiten recordar sus preferencias y mejorar su experiencia de navegación.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">2. Cookies que Utilizamos</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Cookies esenciales:</strong> Necesarias para el funcionamiento básico de la plataforma.</li>
              <li><strong>Cookies de preferencias:</strong> Permiten recordar su configuración de idioma y tema.</li>
              <li><strong>Cookies analíticas:</strong> Nos ayudan a entender cómo interactúa con la plataforma.</li>
              <li><strong>Cookies de rendimiento:</strong> Mejoran la velocidad y el rendimiento del sitio.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">3. Gestión de Cookies</h2>
            <p>Puede configurar su navegador para rechazar cookies o ser notificado cuando se envían. Tenga en cuenta que algunas funcionalidades de la plataforma pueden no funcionar correctamente sin cookies.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">4. Contacto</h2>
            <p>Para más información sobre nuestra política de cookies, contacte con nosotros en privacidad@legalflow.com.</p>
          </section>
        </div>
      </div>
    </main>
    <Footer />
  </div>
);

export default Cookies;
