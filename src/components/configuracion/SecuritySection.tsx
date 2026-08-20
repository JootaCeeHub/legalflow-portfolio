
import { Fingerprint, Globe, Lock, Smartphone } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const SecuritySection = () => {
  return (
    <Card className="border-gray-200/80 shadow-sm hover:shadow elegant-shadow">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lock className="w-5 h-5 text-primary" />
          Privacidad y Seguridad
        </CardTitle>
        <CardDescription>
          Configura las opciones de privacidad y seguridad
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <Label>Autenticación biométrica</Label>
            <p className="text-sm text-gray-500">
              Usa tu huella digital para iniciar sesión
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Fingerprint className="w-4 h-4 text-gray-500" />
            <Switch />
          </div>
        </div>
        <Separator className="my-6" />
        <div className="flex items-center justify-between">
          <div>
            <Label>Sesiones activas</Label>
            <p className="text-sm text-gray-500">
              Gestiona los dispositivos conectados
            </p>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" className="border-gray-200">Ver sesiones</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Sesiones activas</DialogTitle>
                <DialogDescription>
                  Dispositivos conectados a tu cuenta
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 my-4">
                <div className="flex items-center justify-between p-3 bg-accent/30 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Smartphone className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-sm font-medium">iPhone 13</p>
                      <p className="text-xs text-gray-500">Madrid, España</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="border-gray-200">Cerrar sesión</Button>
                </div>
                <div className="flex items-center justify-between p-3 bg-accent/30 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Globe className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-sm font-medium">Chrome - Windows</p>
                      <p className="text-xs text-gray-500">Barcelona, España</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="border-gray-200">Cerrar sesión</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
        <Separator className="my-6" />
        <div className="flex items-center justify-between">
          <div>
            <Label>Visibilidad del perfil</Label>
            <p className="text-sm text-gray-500">
              Controla quién puede ver tu perfil
            </p>
          </div>
          <Select defaultValue="contacts">
            <SelectTrigger className="w-[180px] border-gray-200">
              <SelectValue placeholder="Seleccionar visibilidad" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="public">Público</SelectItem>
              <SelectItem value="contacts">Solo contactos</SelectItem>
              <SelectItem value="private">Privado</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
};

export default SecuritySection;
