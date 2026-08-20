
export interface Tramite {
  id: number;
  title: string;
  description: string;
  type: "registro_marca" | "constitucion_empresa" | "licencia_actividad" | "permiso_obra" | "otros";
  status: "pendiente" | "en_proceso" | "revision" | "completado" | "rechazado";
  progress: number;
  deadline: string;
  assignedTo?: string;
  documents: {
    id: number;
    name: string;
    status: "pendiente" | "aprobado" | "rechazado";
    required: boolean;
  }[];
  history: {
    date: string;
    action: string;
    user: string;
    comments?: string;
  }[];
  requirements: string[];
  cost?: number;
  estimatedTime?: string;
}
