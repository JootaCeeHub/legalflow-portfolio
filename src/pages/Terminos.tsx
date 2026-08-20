import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Terminos = () => (
  <div className="min-h-screen bg-background">
    <Helmet>
      <title>Términos de Servicio - LegalFlow</title>
      <meta name="description" content="Términos y condiciones de uso de la plataforma LegalFlow." />
    </Helmet>
    <Navbar />
    <main className="pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl font-serif font-bold text-foreground mb-8">Términos de Servicio</h1>
        <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
          <p className="text-sm text-muted-foreground">Última actualización: 1 de enero de 2026</p>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">1. Aceptación de los Términos</h2>
            <p>Al acceder y utilizar LegalFlow, usted acepta estos términos de servicio en su totalidad. Si no está de acuerdo con alguna parte, no debe utilizar la plataforma.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">2. Descripción del Servicio</h2>
            <p>LegalFlow es una plataforma digital que ofrece herramientas de gestión legal, firma digital, asistencia jurídica mediante IA y conexión con profesionales del derecho.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">3. Registro y Cuenta</h2>
            <p>Para acceder a determinadas funcionalidades es necesario crear una cuenta proporcionando información veraz y actualizada. El usuario es responsable de mantener la confidencialidad de sus credenciales.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">4. Uso Aceptable</h2>
            <p>El usuario se compromete a utilizar la plataforma de forma lícita, respetando los derechos de terceros y absteniéndose de cualquier actividad que pueda dañar el servicio.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">5. Propiedad Intelectual</h2>
            <p>Todos los contenidos, diseños, marcas y software de LegalFlow son propiedad exclusiva de LegalFlow S.L. y están protegidos por las leyes de propiedad intelectual.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">6. Limitación de Responsabilidad</h2>
            <p>LegalFlow no sustituye el asesoramiento legal profesional. Las herramientas de IA proporcionan orientación general y no constituyen consejo legal vinculante.</p>
          </section>
        </div>
      </div>
    </main>
    <Footer />
  </div>
);

export default Terminos;
