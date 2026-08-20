import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Privacidad = () => (
  <div className="min-h-screen bg-background">
    <Helmet>
      <title>Política de Privacidad - LegalFlow</title>
      <meta name="description" content="Política de privacidad de LegalFlow. Información sobre el tratamiento de datos personales." />
    </Helmet>
    <Navbar />
    <main className="pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl font-serif font-bold text-foreground mb-8">Política de Privacidad</h1>
        <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
          <p className="text-sm text-muted-foreground">Última actualización: 1 de enero de 2026</p>
          
          <section>
            <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">1. Responsable del Tratamiento</h2>
            <p>LegalFlow S.L., con CIF B-12345678, domicilio en Calle Principal 123, 28001 Madrid, es responsable del tratamiento de sus datos personales.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">2. Datos que Recopilamos</h2>
            <p>Recopilamos los datos personales que usted nos proporciona directamente: nombre, email, teléfono, y los datos generados por su uso de la plataforma: historial de navegación, preferencias y datos de uso.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">3. Finalidad del Tratamiento</h2>
            <p>Sus datos se utilizan para prestar los servicios contratados, gestionar su cuenta, enviar comunicaciones relevantes y mejorar nuestros servicios.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">4. Base Legal</h2>
            <p>El tratamiento se basa en la ejecución del contrato de servicios, el consentimiento expreso para comunicaciones comerciales y el interés legítimo para mejora de servicios.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">5. Derechos del Usuario</h2>
            <p>Puede ejercer sus derechos de acceso, rectificación, supresión, limitación, portabilidad y oposición escribiendo a privacidad@legalflow.com.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">6. Contacto</h2>
            <p>Para cualquier consulta sobre privacidad, contacte con nuestro Delegado de Protección de Datos en dpo@legalflow.com.</p>
          </section>
        </div>
      </div>
    </main>
    <Footer />
  </div>
);

export default Privacidad;
