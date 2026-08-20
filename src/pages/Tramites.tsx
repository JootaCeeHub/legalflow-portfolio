
import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Plus, 
  Search, 
  Filter, 
  Clock, 
  ArrowRight,
  FileText,
  AlertCircle,
  CheckCircle2,
  Calendar,
  Upload,
  User
} from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import Navbar from "@/components/Navbar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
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
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import type { Tramite } from "@/types/tramite";

const Tramites = () => {
  const { toast } = useToast();
  const [selectedTramite, setSelectedTramite] = useState<Tramite | null>(null);

  const tramites: Tramite[] = [
    {
      id: 1,
      title: "Registro de Marca",
      description: "Proceso de registro de marca comercial",
      type: "registro_marca",
      status: "en_proceso",
      progress: 25,
      deadline: "2024-03-15",
      assignedTo: "Ana García",
      documents: [
        {
          id: 1,
          name: "Formulario de solicitud",
          status: "aprobado",
          required: true
        },
        {
          id: 2,
          name: "Logo en alta resolución",
          status: "pendiente",
          required: true
        },
        {
          id: 3,
          name: "Comprobante de pago",
          status: "pendiente",
          required: true
        }
      ],
      history: [
        {
          date: "2024-02-10",
          action: "Inicio del trámite",
          user: "Juan Pérez",
          comments: "Solicitud recibida correctamente"
        },
        {
          date: "2024-02-12",
          action: "Documento aprobado",
          user: "Ana García",
          comments: "Formulario de solicitud validado"
        }
      ],
      requirements: [
        "Formulario de solicitud completo",
        "Logo en formato vectorial",
        "Comprobante de pago de tasas",
        "Documento de identidad del solicitante"
      ],
      cost: 300,
      estimatedTime: "2-3 meses"
    },
    // ... más trámites aquí
  ];

  const handleStartTramite = (type: string) => {
    toast({
      title: "Trámite iniciado",
      description: `Se ha iniciado un nuevo trámite de tipo: ${type}`,
    });
  };

  const handleUploadDocument = (tramiteId: number, document: File) => {
    toast({
      title: "Documento subido",
      description: `Se ha subido el documento ${document.name} al trámite #${tramiteId}`,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pendiente":
        return "bg-yellow-100 text-yellow-800";
      case "en_proceso":
        return "bg-blue-100 text-blue-800";
      case "revision":
        return "bg-purple-100 text-purple-800";
      case "completado":
        return "bg-green-100 text-green-800";
      case "rechazado":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Mis Trámites</h1>
              <p className="text-gray-600">Gestiona y hace seguimiento a tus trámites legales</p>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="w-4 h-4" />
                  Nuevo Trámite
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Iniciar nuevo trámite</DialogTitle>
                  <DialogDescription>
                    Selecciona el tipo de trámite que deseas iniciar
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="tramite-type">Tipo de trámite</Label>
                    <Select onValueChange={(value) => handleStartTramite(value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona un tipo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="registro_marca">Registro de Marca</SelectItem>
                        <SelectItem value="constitucion_empresa">Constitución de Empresa</SelectItem>
                        <SelectItem value="licencia_actividad">Licencia de Actividad</SelectItem>
                        <SelectItem value="permiso_obra">Permiso de Obra</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit">Iniciar trámite</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <div className="flex gap-4 items-center">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Buscar trámites..."
                className="pl-10"
              />
            </div>
            <Select>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos</SelectItem>
                <SelectItem value="pendiente">Pendientes</SelectItem>
                <SelectItem value="en_proceso">En Proceso</SelectItem>
                <SelectItem value="completado">Completados</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="gap-2">
              <Filter className="w-4 h-4" />
              Filtrar
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tramites.map((tramite) => (
              <motion.div
                key={tramite.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-6 space-y-4"
                onClick={() => setSelectedTramite(tramite)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold text-gray-900">{tramite.title}</h3>
                  </div>
                  <Badge variant="outline" className={getStatusColor(tramite.status)}>
                    {tramite.status.replace("_", " ")}
                  </Badge>
                </div>
                
                <p className="text-sm text-gray-500">{tramite.description}</p>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Progreso</span>
                    <span className="font-medium">{tramite.progress}%</span>
                  </div>
                  <Progress value={tramite.progress} className="h-2" />
                </div>

                <div className="flex items-center justify-between pt-4">
                  <div className="text-sm text-gray-500">
                    <Calendar className="w-4 h-4 inline mr-1" />
                    <span>Fecha límite: {tramite.deadline}</span>
                  </div>
                  <Button variant="ghost" size="sm" className="gap-2">
                    Ver Detalles
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>

          {selectedTramite && (
            <Dialog open={!!selectedTramite} onOpenChange={() => setSelectedTramite(null)}>
              <DialogContent className="max-w-4xl">
                <DialogHeader>
                  <DialogTitle>Detalles del Trámite</DialogTitle>
                  <DialogDescription>
                    {selectedTramite.description}
                  </DialogDescription>
                </DialogHeader>
                
                <Tabs defaultValue="details" className="w-full">
                  <TabsList>
                    <TabsTrigger value="details">Detalles</TabsTrigger>
                    <TabsTrigger value="documents">Documentos</TabsTrigger>
                    <TabsTrigger value="history">Historial</TabsTrigger>
                    <TabsTrigger value="requirements">Requisitos</TabsTrigger>
                  </TabsList>

                  <TabsContent value="details" className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Estado</Label>
                        <Badge className={getStatusColor(selectedTramite.status)}>
                          {selectedTramite.status.replace("_", " ")}
                        </Badge>
                      </div>
                      <div>
                        <Label>Asignado a</Label>
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          {selectedTramite.assignedTo}
                        </div>
                      </div>
                      <div>
                        <Label>Costo estimado</Label>
                        <p>€{selectedTramite.cost}</p>
                      </div>
                      <div>
                        <Label>Tiempo estimado</Label>
                        <p>{selectedTramite.estimatedTime}</p>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="documents" className="space-y-4">
                    <div className="grid gap-4">
                      {selectedTramite.documents.map((doc) => (
                        <div key={doc.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <FileText className="w-5 h-5 text-gray-500" />
                            <div>
                              <p className="font-medium">{doc.name}</p>
                              <p className="text-sm text-gray-500">
                                {doc.required ? "Requerido" : "Opcional"}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <Badge variant="outline" className={getStatusColor(doc.status)}>
                              {doc.status}
                            </Badge>
                            <Button variant="outline" size="sm" className="gap-2">
                              <Upload className="w-4 h-4" />
                              Subir
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="history" className="space-y-4">
                    <div className="space-y-4">
                      {selectedTramite.history.map((event, index) => (
                        <div key={index} className="flex gap-4 p-4 border rounded-lg">
                          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                            <Clock className="w-6 h-6 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium">{event.action}</p>
                            <p className="text-sm text-gray-500">{event.date}</p>
                            <p className="text-sm text-gray-500">Por: {event.user}</p>
                            {event.comments && (
                              <p className="text-sm text-gray-600 mt-2">{event.comments}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="requirements" className="space-y-4">
                    <div className="space-y-2">
                      {selectedTramite.requirements.map((req, index) => (
                        <div key={index} className="flex items-center gap-2 p-2">
                          <CheckCircle2 className="w-5 h-5 text-primary" />
                          <span>{req}</span>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>

                <DialogFooter>
                  <Button variant="outline" onClick={() => setSelectedTramite(null)}>
                    Cerrar
                  </Button>
                  <Button>Actualizar estado</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          )}
        </motion.div>
      </main>
    </div>
  );
};

export default Tramites;
