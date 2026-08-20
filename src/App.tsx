import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { AppProvider } from "@/contexts/AppContext";
import { SupabaseAuthProvider } from "@/hooks/useSupabaseAuth";
import { AuthProvider } from "@/hooks/useAuth";
import { RBACProvider } from "@/hooks/useRBAC";
import ErrorBoundary from "@/components/ui/error-boundary";
import { environment, logEnvironmentStatus } from "@/config/environment";

// Pages
import Index from "@/pages/Index";
import Dashboard from "@/pages/Dashboard";
import Documentos from "@/pages/Documentos";
import Tramites from "@/pages/Tramites";
import TramitesCiviles from "@/pages/TramitesCiviles";
import Pagos from "@/pages/Pagos";
import FirmaDigital from "@/pages/FirmaDigital";
import AsistenteLegal from "@/pages/AsistenteLegal";
import Consultoria from "@/pages/Consultoria";
import ServiciosEmpresariales from "@/pages/ServiciosEmpresariales";
import PropiedadIntelectual from "@/pages/PropiedadIntelectual";
import Seguridad from "@/pages/Seguridad";
import Directorio from "@/pages/Directorio";
import Notificaciones from "@/pages/Notificaciones";
import Configuracion from "@/pages/Configuracion";
import Ubicaciones from "@/pages/Ubicaciones";
import Nosotros from "@/pages/Nosotros";
import Contacto from "@/pages/Contacto";
import FAQ from "@/pages/FAQ";
import Ayuda from "@/pages/Ayuda";
import NotFound from "@/pages/NotFound";
import CalendarPage from "@/pages/CalendarPage";
import TicketsPage from "@/pages/TicketsPage";
import SystemStatus from "@/pages/SystemStatus";
import Profesionales from "@/pages/Profesionales";
import Particulares from "@/pages/Particulares";
import Sectores from "@/pages/Sectores";
import Blog from "@/pages/Blog";
import Prensa from "@/pages/Prensa";
import Empleo from "@/pages/Empleo";
import Privacidad from "@/pages/Privacidad";
import Terminos from "@/pages/Terminos";
import Cookies from "@/pages/Cookies";

import "./App.css";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 10,
      retry: (failureCount, error: any) => {
        if (error?.status >= 400 && error?.status < 500) {
          return false;
        }
        return failureCount < 3;
      },
    },
  },
});

if (environment.mode.isDevelopment) {
  logEnvironmentStatus();
}

function App() {
  return (
    <ErrorBoundary>
      <HelmetProvider>
        <QueryClientProvider client={queryClient}>
          <SupabaseAuthProvider>
            <AuthProvider>
              <RBACProvider>
                <AppProvider>
                  <Router>
                    <div className="App">
                      <Routes>
                        <Route path="/" element={<Index />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/documentos" element={<Documentos />} />
                        <Route path="/tramites" element={<Tramites />} />
                        <Route path="/tramites-civiles" element={<TramitesCiviles />} />
                        <Route path="/civiles" element={<TramitesCiviles />} />
                        <Route path="/pagos" element={<Pagos />} />
                        <Route path="/firma-digital" element={<FirmaDigital />} />
                        <Route path="/asistente-legal" element={<AsistenteLegal />} />
                        <Route path="/asistente" element={<AsistenteLegal />} />
                        <Route path="/consultoria" element={<Consultoria />} />
                        <Route path="/servicios-empresariales" element={<ServiciosEmpresariales />} />
                        <Route path="/empresas" element={<ServiciosEmpresariales />} />
                        <Route path="/propiedad-intelectual" element={<PropiedadIntelectual />} />
                        <Route path="/seguridad" element={<Seguridad />} />
                        <Route path="/directorio" element={<Directorio />} />
                        <Route path="/notificaciones" element={<Notificaciones />} />
                        <Route path="/configuracion" element={<Configuracion />} />
                        <Route path="/ubicaciones" element={<Ubicaciones />} />
                        <Route path="/nosotros" element={<Nosotros />} />
                        <Route path="/contacto" element={<Contacto />} />
                        <Route path="/faq" element={<FAQ />} />
                        <Route path="/ayuda" element={<Ayuda />} />
                        <Route path="/calendario" element={<CalendarPage />} />
                        <Route path="/tickets" element={<TicketsPage />} />
                        <Route path="/system-status" element={<SystemStatus />} />
                        <Route path="/profesionales" element={<Profesionales />} />
                        <Route path="/particulares" element={<Particulares />} />
                        <Route path="/sectores" element={<Sectores />} />
                        <Route path="/blog" element={<Blog />} />
                        <Route path="/prensa" element={<Prensa />} />
                        <Route path="/trabaja" element={<Empleo />} />
                        <Route path="/privacidad" element={<Privacidad />} />
                        <Route path="/terminos" element={<Terminos />} />
                        <Route path="/cookies" element={<Cookies />} />
                        <Route path="*" element={<NotFound />} />
                      </Routes>
                      <Toaster />
                    </div>
                  </Router>
                </AppProvider>
              </RBACProvider>
            </AuthProvider>
          </SupabaseAuthProvider>
        </QueryClientProvider>
      </HelmetProvider>
    </ErrorBoundary>
  );
}

export default App;
