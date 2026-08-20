
import { User } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const ProfileSection = () => {
  return (
    <Card className="border-gray-200/80 shadow-sm hover:shadow elegant-shadow">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <User className="w-5 h-5 text-primary" />
          Perfil y Cuenta
        </CardTitle>
        <CardDescription>
          Gestiona tu información personal y preferencias de cuenta
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Nombre</Label>
              <Input placeholder="Tu nombre" className="border-gray-200 focus:border-primary focus-visible:ring-primary/30" />
            </div>
            <div className="space-y-2">
              <Label>Apellido</Label>
              <Input placeholder="Tu apellido" className="border-gray-200 focus:border-primary focus-visible:ring-primary/30" />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Correo electrónico</Label>
            <Input type="email" placeholder="tu@email.com" className="border-gray-200 focus:border-primary focus-visible:ring-primary/30" />
          </div>
        </div>
        <Separator className="my-6" />
        <div className="flex items-center justify-between">
          <div>
            <Label>Mostrar información de contacto</Label>
            <p className="text-sm text-gray-500">
              Permite que otros usuarios vean tu información
            </p>
          </div>
          <Switch />
        </div>
        <Separator className="my-6" />
        <div className="flex items-center justify-between">
          <div>
            <Label>Autenticación de dos factores</Label>
            <p className="text-sm text-gray-500">
              Aumenta la seguridad de tu cuenta
            </p>
          </div>
          <Switch />
        </div>
      </CardContent>
    </Card>
  );
};

export default ProfileSection;
