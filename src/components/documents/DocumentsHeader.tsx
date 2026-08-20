
import { motion } from "framer-motion";
import { Plus, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

interface DocumentsHeaderProps {
  onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const DocumentsHeader = ({ onUpload }: DocumentsHeaderProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex justify-between items-center"
    >
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-gray-900">Mis Documentos</h1>
        <p className="text-sm text-gray-500">
          Gestiona todos tus documentos legales y administrativos
        </p>
      </div>
      <div className="flex gap-2">
        <Dialog>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Upload className="w-4 h-4" />
              Subir
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Subir documento</DialogTitle>
              <DialogDescription>
                Selecciona el archivo que deseas subir
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="file">Archivo</Label>
                <Input
                  id="file"
                  type="file"
                  onChange={onUpload}
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">Subir documento</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Nuevo
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Crear nuevo documento</DialogTitle>
              <DialogDescription>
                Selecciona el tipo de documento que deseas crear
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="title">Título</Label>
                <Input id="title" placeholder="Nombre del documento" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="type">Tipo</Label>
                <Input id="type" placeholder="Tipo de documento" />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">Crear documento</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </motion.div>
  );
};

export default DocumentsHeader;
