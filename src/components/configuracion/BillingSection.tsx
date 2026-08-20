
import { AlertCircle, BadgeAlert, CreditCard, Download, Receipt, Trash2 } from "lucide-react";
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const BillingSection = () => {
  return (
    <>
      <Card className="border-gray-200/80 shadow-sm hover:shadow elegant-shadow">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-primary" />
            Facturación y Pagos
          </CardTitle>
          <CardDescription>
            Gestiona tus métodos de pago y facturación
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>Método de pago predeterminado</Label>
              <p className="text-sm text-gray-500">
                Visa terminada en 4242
              </p>
            </div>
            <Button variant="outline" className="border-gray-200">Cambiar</Button>
          </div>
          <Separator className="my-6" />
          <div className="flex items-center justify-between">
            <div>
              <Label>Historial de facturación</Label>
              <p className="text-sm text-gray-500">
                Ver y descargar facturas
              </p>
            </div>
            <Button variant="outline" className="gap-2 border-gray-200">
              <Receipt className="w-4 h-4" />
              Ver facturas
            </Button>
          </div>
          <Separator className="my-6" />
          <div className="p-4 bg-accent/30 rounded-lg my-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <BadgeAlert className="w-4 h-4 text-primary" />
              </div>
              <div>
                <h4 className="text-sm font-semibold mb-1">Plan Premium Activo</h4>
                <p className="text-sm text-gray-600">Su plan actual incluye todas las funcionalidades premium hasta el 15 de junio de 2025</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-gray-200/80 shadow-sm hover:shadow elegant-shadow">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-primary" />
            Acciones Avanzadas
          </CardTitle>
          <CardDescription>
            Acciones que requieren confirmación adicional
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>Exportar datos</Label>
              <p className="text-sm text-gray-500">
                Descarga una copia de tus datos
              </p>
            </div>
            <Button variant="outline" className="gap-2 border-gray-200">
              <Download className="w-4 h-4" />
              Exportar
            </Button>
          </div>
          <Separator className="my-6" />
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-destructive">Eliminar cuenta</Label>
              <p className="text-sm text-gray-500">
                Esta acción no se puede deshacer
              </p>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="destructive" className="gap-2">
                  <Trash2 className="w-4 h-4" />
                  Eliminar
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>¿Está seguro?</DialogTitle>
                  <DialogDescription>
                    Esta acción no se puede deshacer. Se eliminarán permanentemente todos sus datos y documentos.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter className="mt-4">
                  <Button variant="outline">Cancelar</Button>
                  <Button variant="destructive">Confirmar eliminación</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>
    </>
  );
};

export default BillingSection;
