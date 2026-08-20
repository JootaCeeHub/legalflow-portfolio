
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ConfiguracionHeader from "@/components/configuracion/ConfiguracionHeader";
import ConfiguracionFooter from "@/components/configuracion/ConfiguracionFooter";
import ProfileSection from "@/components/configuracion/ProfileSection";
import NotificationsSection from "@/components/configuracion/NotificationsSection";
import AppearanceSection from "@/components/configuracion/AppearanceSection";
import SecuritySection from "@/components/configuracion/SecuritySection";
import BillingSection from "@/components/configuracion/BillingSection";

const Configuracion = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 mt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          <ConfiguracionHeader />

          <Tabs defaultValue="perfil" className="w-full">
            <TabsList className="grid grid-cols-5 mb-8">
              <TabsTrigger value="perfil" className="text-sm">Perfil</TabsTrigger>
              <TabsTrigger value="notificaciones" className="text-sm">Notificaciones</TabsTrigger>
              <TabsTrigger value="apariencia" className="text-sm">Apariencia</TabsTrigger>
              <TabsTrigger value="seguridad" className="text-sm">Seguridad</TabsTrigger>
              <TabsTrigger value="facturacion" className="text-sm">Facturación</TabsTrigger>
            </TabsList>

            <TabsContent value="perfil" className="space-y-6">
              <ProfileSection />
            </TabsContent>

            <TabsContent value="notificaciones" className="space-y-6">
              <NotificationsSection />
            </TabsContent>

            <TabsContent value="apariencia" className="space-y-6">
              <AppearanceSection />
            </TabsContent>

            <TabsContent value="seguridad" className="space-y-6">
              <SecuritySection />
            </TabsContent>

            <TabsContent value="facturacion" className="space-y-6">
              <BillingSection />
            </TabsContent>
          </Tabs>

          <ConfiguracionFooter />
        </motion.div>
      </main>
    </div>
  );
};

export default Configuracion;
