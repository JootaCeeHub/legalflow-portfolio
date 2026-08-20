
import { FileText, BookOpen, Scale, Users, Building, BriefcaseIcon, Calendar, Ticket } from "lucide-react";
import { motion } from "framer-motion";
import { NavigationMenu, NavigationMenuList } from "@/components/ui/navigation-menu";

// Import the components
import NavLogo from "./navigation/NavLogo";
import NavDropdownMenu from "./navigation/NavDropdownMenu";
import NavLinks from "./navigation/NavLinks";
import NavSettingsMenu from "./navigation/NavSettingsMenu";
import LoginButton from "./navigation/LoginButton";
import NotificationSystem from "./notifications/NotificationSystem";

const Navbar = () => {
  const services = [
    { 
      name: "Firma Digital", 
      path: "/firma-digital",
      description: "Validación electrónica con respaldo legal completo"
    },
    { 
      name: "Asistente Legal", 
      path: "/asistente",
      description: "IA especializada en consultas jurídicas avanzadas"
    },
    { 
      name: "Directorio Legal", 
      path: "/directorio",
      description: "Red de especialistas certificados y verificados"
    },
    { 
      name: "Consultoría", 
      path: "/consultoria",
      description: "Asesoramiento jurídico personalizado y estratégico"
    },
  ];

  const solutions = [
    { 
      name: "Para Empresas", 
      path: "/empresas",
      description: "Soluciones integrales corporativas y empresariales"
    },
    { 
      name: "Trámites Civiles", 
      path: "/civiles",
      description: "Gestión completa de procesos civiles"
    },
    { 
      name: "Propiedad Intelectual", 
      path: "/propiedad-intelectual",
      description: "Protección integral de activos intelectuales"
    },
  ];

  const resources = [
    { 
      name: "Documentos", 
      path: "/documentos",
      icon: FileText,
      description: "Gestor avanzado de documentos legales"
    },
    { 
      name: "Trámites", 
      path: "/tramites",
      icon: Scale,
      description: "Seguimiento integral de procesos activos"
    },
    { 
      name: "Notificaciones", 
      path: "/notificaciones",
      icon: BookOpen,
      description: "Centro completo de alertas legales"
    },
    { 
      name: "Calendario", 
      path: "/calendario",
      icon: Calendar,
      description: "Sistema de citas y programación"
    },
    { 
      name: "Tickets", 
      path: "/tickets",
      icon: Ticket,
      description: "Sistema de casos y seguimiento"
    },
  ];

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-b border-gray-200/80 z-50 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <motion.div 
            className="flex items-center"
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <NavLogo />
          </motion.div>
          
          <motion.div 
            className="hidden md:flex items-center space-x-8"
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <NavigationMenu>
              <NavigationMenuList className="flex items-center space-x-6">
                <NavDropdownMenu 
                  title="Servicios" 
                  items={services} 
                  columns={2} 
                  width="500px" 
                />
                <NavDropdownMenu 
                  title="Soluciones" 
                  items={solutions} 
                  width="400px"
                />
                <NavDropdownMenu 
                  title="Recursos" 
                  items={resources} 
                  hasIcons={true} 
                  width="350px"
                />
              </NavigationMenuList>
            </NavigationMenu>
            
            <div className="flex items-center space-x-6">
              <NavLinks />
              <div className="flex items-center space-x-3">
                <NotificationSystem />
                <NavSettingsMenu />
                <LoginButton />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
