
import { useState } from "react";
import { motion } from "framer-motion";
import { Settings, Moon, Sun, Monitor, Globe, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTheme } from "next-themes";
import { Link } from "react-router-dom";

const NavSettingsMenu = () => {
  const { theme, setTheme } = useTheme();

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Button
            variant="ghost"
            size="sm"
            className="h-10 w-10 rounded-full p-0 hover:bg-gray-100/80 transition-colors"
            aria-label="Configuración de la aplicación"
          >
            <Settings className="h-5 w-5 text-gray-600" />
          </Button>
        </motion.div>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent 
        align="end" 
        className="w-56 bg-white border border-gray-200 shadow-lg rounded-lg p-1"
        sideOffset={8}
      >
        <div className="px-3 py-2 border-b border-gray-100 mb-1">
          <p className="text-sm font-medium text-gray-900">Configuración</p>
          <p className="text-xs text-gray-500">Personaliza tu experiencia</p>
        </div>

        <div className="py-1">
          <p className="px-3 py-1 text-xs font-medium text-gray-500 uppercase tracking-wider">
            Apariencia
          </p>
          
          <DropdownMenuItem
            onClick={() => handleThemeChange("light")}
            className="flex items-center gap-3 px-3 py-2 text-sm cursor-pointer hover:bg-gray-50 rounded"
          >
            <Sun className="h-4 w-4" />
            <span>Modo Claro</span>
            {theme === "light" && (
              <div className="ml-auto w-2 h-2 bg-primary rounded-full" />
            )}
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() => handleThemeChange("dark")}
            className="flex items-center gap-3 px-3 py-2 text-sm cursor-pointer hover:bg-gray-50 rounded"
          >
            <Moon className="h-4 w-4" />
            <span>Modo Oscuro</span>
            {theme === "dark" && (
              <div className="ml-auto w-2 h-2 bg-primary rounded-full" />
            )}
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() => handleThemeChange("system")}
            className="flex items-center gap-3 px-3 py-2 text-sm cursor-pointer hover:bg-gray-50 rounded"
          >
            <Monitor className="h-4 w-4" />
            <span>Sistema</span>
            {theme === "system" && (
              <div className="ml-auto w-2 h-2 bg-primary rounded-full" />
            )}
          </DropdownMenuItem>
        </div>

        <DropdownMenuSeparator />

        <div className="py-1">
          <p className="px-3 py-1 text-xs font-medium text-gray-500 uppercase tracking-wider">
            Sistema
          </p>

          <DropdownMenuItem asChild>
            <Link 
              to="/system-status" 
              className="flex items-center gap-3 px-3 py-2 text-sm cursor-pointer hover:bg-gray-50 rounded"
            >
              <Activity className="h-4 w-4" />
              <span>Estado del Sistema</span>
            </Link>
          </DropdownMenuItem>

          <DropdownMenuItem asChild>
            <Link 
              to="/configuracion" 
              className="flex items-center gap-3 px-3 py-2 text-sm cursor-pointer hover:bg-gray-50 rounded"
            >
              <Settings className="h-4 w-4" />
              <span>Configuración</span>
            </Link>
          </DropdownMenuItem>
        </div>

        <DropdownMenuSeparator />

        <div className="py-1">
          <p className="px-3 py-1 text-xs font-medium text-gray-500 uppercase tracking-wider">
            Idioma
          </p>
          
          <DropdownMenuItem className="flex items-center gap-3 px-3 py-2 text-sm cursor-pointer hover:bg-gray-50 rounded">
            <Globe className="h-4 w-4" />
            <span>Español</span>
            <div className="ml-auto w-2 h-2 bg-primary rounded-full" />
          </DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default NavSettingsMenu;
