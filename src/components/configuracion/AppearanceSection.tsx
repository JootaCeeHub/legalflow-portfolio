
import { Moon, Palette, Sun, Monitor } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTheme } from "@/contexts/ThemeContext";
import { useI18n, type Locale } from "@/contexts/I18nContext";

const AppearanceSection = () => {
  const { theme, actualTheme, setTheme } = useTheme();
  const { locale, setLocale, t } = useI18n();

  const handleThemeChange = (newTheme: 'light' | 'dark' | 'system') => {
    setTheme(newTheme);
  };

  const handleLanguageChange = (newLocale: string) => {
    setLocale(newLocale as Locale);
  };

  return (
    <Card className="border-gray-200/80 shadow-sm hover:shadow elegant-shadow dark:border-gray-700 dark:bg-gray-800">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 dark:text-gray-100">
          <Palette className="w-5 h-5 text-primary" />
          Apariencia
        </CardTitle>
        <CardDescription className="dark:text-gray-400">
          Personaliza la apariencia de la plataforma
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <Label className="dark:text-gray-200">Tema</Label>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Cambia entre tema claro, oscuro o automático
            </p>
          </div>
          <div className="flex gap-2">
            <Button 
              variant={theme === 'light' ? 'default' : 'outline'} 
              size="icon" 
              onClick={() => handleThemeChange('light')}
              className="border-gray-200 dark:border-gray-600"
            >
              <Sun className="w-4 h-4" />
            </Button>
            <Button 
              variant={theme === 'dark' ? 'default' : 'outline'} 
              size="icon" 
              onClick={() => handleThemeChange('dark')}
              className="border-gray-200 dark:border-gray-600"
            >
              <Moon className="w-4 h-4" />
            </Button>
            <Button 
              variant={theme === 'system' ? 'default' : 'outline'} 
              size="icon" 
              onClick={() => handleThemeChange('system')}
              className="border-gray-200 dark:border-gray-600"
            >
              <Monitor className="w-4 h-4" />
            </Button>
          </div>
        </div>
        
        <Separator className="my-6 dark:border-gray-600" />
        
        <div className="flex items-center justify-between">
          <div>
            <Label className="dark:text-gray-200">Idioma</Label>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Selecciona tu idioma preferido
            </p>
          </div>
          <Select value={locale} onValueChange={handleLanguageChange}>
            <SelectTrigger className="w-[180px] border-gray-200 dark:border-gray-600 dark:bg-gray-700">
              <SelectValue placeholder="Seleccionar idioma" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="es">Español</SelectItem>
              <SelectItem value="en">English</SelectItem>
              <SelectItem value="pt">Português</SelectItem>
              <SelectItem value="fr">Français</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <Separator className="my-6 dark:border-gray-600" />
        
        <div className="flex items-center justify-between">
          <div>
            <Label className="dark:text-gray-200">Densidad de contenido</Label>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Ajusta el espaciado del contenido
            </p>
          </div>
          <Select defaultValue="normal">
            <SelectTrigger className="w-[180px] border-gray-200 dark:border-gray-600 dark:bg-gray-700">
              <SelectValue placeholder="Seleccionar densidad" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="compact">Compacto</SelectItem>
              <SelectItem value="normal">Normal</SelectItem>
              <SelectItem value="comfortable">Cómodo</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <Separator className="my-6 dark:border-gray-600" />
        
        <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600">
          <div className="flex items-center gap-3 mb-2">
            <div className={`w-4 h-4 rounded-full ${actualTheme === 'dark' ? 'bg-gray-800' : 'bg-white'} border-2 border-gray-300 dark:border-gray-500`}></div>
            <span className="text-sm font-medium dark:text-gray-200">
              Tema actual: {actualTheme === 'dark' ? 'Oscuro' : 'Claro'}
            </span>
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            {theme === 'system' 
              ? 'El tema se ajusta automáticamente según las preferencias de tu sistema'
              : `Has seleccionado el tema ${theme === 'dark' ? 'oscuro' : 'claro'} manualmente`
            }
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default AppearanceSection;
