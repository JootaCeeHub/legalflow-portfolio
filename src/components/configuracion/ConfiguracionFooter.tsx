
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";

const ConfiguracionFooter = () => {
  const { toast } = useToast();

  const handleSave = () => {
    toast({
      title: "Configuración guardada",
      description: "Los cambios han sido guardados exitosamente",
    });
  };

  return (
    <div className="flex justify-end gap-4 pt-6">
      <Button variant="outline" className="border-gray-200">Cancelar</Button>
      <Button onClick={handleSave} className="premium-button">Guardar cambios</Button>
    </div>
  );
};

export default ConfiguracionFooter;
