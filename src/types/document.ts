
export interface Document {
  id: number;
  title: string;
  type: string;
  date: string;
  status: "Pendiente" | "Firmado" | "Completado" | "En Revisión" | "En Proceso";
  category: string;
  priority: "Alta" | "Media" | "Baja";
  tags?: string[];
  lastModified?: string;
  size?: string;
  sharedWith?: string[];
  folder?: string;
}
