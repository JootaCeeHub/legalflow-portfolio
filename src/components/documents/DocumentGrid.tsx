
import { motion } from "framer-motion";
import { FileText, Eye, Download, Share2, Trash2, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Document } from "@/types/document";

interface DocumentGridProps {
  documents: Document[];
  handleAction: (action: string, documentId: number) => void;
}

const DocumentGrid = ({ documents, handleAction }: DocumentGridProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {documents.map((doc) => (
        <motion.div
          key={doc.id}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card-gradient p-4 rounded-lg shadow-sm hover:shadow-md transition-all border border-border/50"
        >
          <div className="flex items-start justify-between">
            <div className={`p-2 rounded-lg ${
              doc.status === "Completado" ? "bg-green-100 text-green-600" :
              doc.status === "Pendiente" ? "bg-yellow-100 text-yellow-600" :
              doc.status === "En Proceso" ? "bg-blue-100 text-blue-600" :
              "bg-gray-100 text-gray-600"
            }`}>
              <FileText className="w-5 h-5" />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem onClick={() => handleAction("Ver", doc.id)}>
                  <Eye className="w-4 h-4 mr-2" />
                  Ver documento
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleAction("Descargar", doc.id)}>
                  <Download className="w-4 h-4 mr-2" />
                  Descargar
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleAction("Compartir", doc.id)}>
                  <Share2 className="w-4 h-4 mr-2" />
                  Compartir
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={() => handleAction("Eliminar", doc.id)}
                  className="text-red-600 focus:text-red-600"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Eliminar
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <div className="mt-4">
            <h3 className="font-medium text-gray-900">{doc.title}</h3>
            <p className="text-sm text-gray-500 mt-1">{doc.type}</p>
          </div>
          <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
            <span>{doc.date}</span>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
              doc.status === "Completado" ? "bg-green-100 text-green-800" :
              doc.status === "Pendiente" ? "bg-yellow-100 text-yellow-800" :
              doc.status === "Firmado" ? "bg-blue-100 text-blue-800" :
              "bg-gray-100 text-gray-600"
            }`}>
              {doc.status}
            </span>
          </div>
          {doc.tags && doc.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {doc.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-primary/5 text-primary"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
};

export default DocumentGrid;
