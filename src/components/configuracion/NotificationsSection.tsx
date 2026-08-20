
import { Bell, Volume2 } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const NotificationsSection = () => {
  return (
    <Card className="border-gray-200/80 shadow-sm hover:shadow elegant-shadow">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-primary" />
          Notificaciones
        </CardTitle>
        <CardDescription>
          Configura cómo y cuándo quieres recibir notificaciones
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <Label>Notificaciones por correo</Label>
            <p className="text-sm text-gray-500">
              Recibe actualizaciones en tu email
            </p>
          </div>
          <Switch />
        </div>
        <Separator className="my-6" />
        <div className="flex items-center justify-between">
          <div>
            <Label>Notificaciones push</Label>
            <p className="text-sm text-gray-500">
              Recibe notificaciones en tu navegador
            </p>
          </div>
          <Switch />
        </div>
        <Separator className="my-6" />
        <div className="flex items-center justify-between">
          <div>
            <Label>Sonidos de notificación</Label>
            <p className="text-sm text-gray-500">
              Activa o desactiva los sonidos
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Volume2 className="w-4 h-4 text-gray-500" />
            <Switch />
          </div>
        </div>
        <div className="space-y-2 mt-6">
          <Label>Preferencias de notificación</Label>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Documentos nuevos</span>
              <Switch />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Mensajes</span>
              <Switch />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Actualizaciones del sistema</span>
              <Switch />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default NotificationsSection;
