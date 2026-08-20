
import { Document } from "@/types/document";

export const useDocumentsData = () => {
  const documents: Document[] = [
    {
      id: 1,
      title: "Contrato de Servicios",
      type: "Contrato",
      date: "2024-02-09",
      status: "Pendiente",
      category: "Legal",
      priority: "Alta",
      tags: ["Urgente", "Cliente Nuevo"],
      lastModified: "2024-02-09 14:30",
      size: "1.2 MB",
      sharedWith: ["Ana García", "Juan López"],
      folder: "Contratos"
    },
    {
      id: 2,
      title: "Acuerdo de Confidencialidad",
      type: "Acuerdo",
      date: "2024-02-08",
      status: "Firmado",
      category: "Legal",
      priority: "Media",
      tags: ["Confidencial"],
      lastModified: "2024-02-08 09:15",
      size: "845 KB",
      sharedWith: ["María Sánchez"],
      folder: "Acuerdos"
    },
    {
      id: 3,
      title: "Factura #001",
      type: "Factura",
      date: "2024-02-07",
      status: "Completado",
      category: "Finanzas",
      priority: "Baja",
      tags: ["Factura"],
      lastModified: "2024-02-07 10:00",
      size: "500 KB",
      sharedWith: ["Carlos Martínez"],
      folder: "Facturas"
    },
    {
      id: 4,
      title: "Permiso de Construcción",
      type: "Permiso",
      date: "2024-02-06",
      status: "En Revisión",
      category: "Administrativo",
      priority: "Alta",
      tags: ["Permiso"],
      lastModified: "2024-02-06 11:30",
      size: "300 KB",
      sharedWith: ["Luis Pérez"],
      folder: "Administrativo"
    },
    {
      id: 5,
      title: "Declaración de Impuestos",
      type: "Declaración",
      date: "2024-02-05",
      status: "Pendiente",
      category: "Finanzas",
      priority: "Alta",
      tags: ["Impuestos"],
      lastModified: "2024-02-05 12:00",
      size: "200 KB",
      sharedWith: ["Ana García"],
      folder: "Finanzas"
    },
    {
      id: 6,
      title: "Registro de Marca",
      type: "Registro",
      date: "2024-02-04",
      status: "En Proceso",
      category: "Legal",
      priority: "Media",
      tags: ["Registro"],
      lastModified: "2024-02-04 13:00",
      size: "100 KB",
      sharedWith: ["Juan López"],
      folder: "Legal"
    }
  ];

  const folders = [
    { name: "Todos", count: documents.length },
    { name: "Contratos", count: documents.filter(d => d.folder === "Contratos").length },
    { name: "Acuerdos", count: documents.filter(d => d.folder === "Acuerdos").length },
    { name: "Facturas", count: documents.filter(d => d.folder === "Facturas").length },
  ];

  return {
    documents,
    folders
  };
};
