import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  Trash2,
  Edit,
  Eye,
  Share,
  Archive,
  Tag,
  Calendar,
  User,
  CheckCircle,
  Clock,
  AlertCircle,
  X,
  Grid,
  List,
  SortAsc,
  SortDesc,
  MoreHorizontal
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useDocumentManager } from '@/hooks/useDocumentManager';
import { Document } from '@/types/documentManager';
import { useDialog } from '@/hooks/useDialog';

interface DocumentManagerProps {
  className?: string;
}

const DocumentManager: React.FC<DocumentManagerProps> = ({ className }) => {
  const {
    documents,
    filter,
    sort,
    selectedDocuments,
    isLoading,
    setFilter,
    setSort,
    setSelectedDocuments,
    selectDocument,
    deselectDocument,
    selectAllDocuments,
    clearSelection,
    deleteDocument,
    bulkUpdateStatus,
    getDocumentStats
  } = useDocumentManager();

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const { isOpen: isFilterOpen, openDialog: openFilter, closeDialog: closeFilter } = useDialog();
  const { isOpen: isCreateOpen, openDialog: openCreate, closeDialog: closeCreate } = useDialog();

  const stats = getDocumentStats();

  const getStatusIcon = (status: Document['status']) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'review':
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'rejected':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      case 'archived':
        return <Archive className="w-4 h-4 text-gray-500" />;
      default:
        return <FileText className="w-4 h-4 text-blue-500" />;
    }
  };

  const getTypeColor = (type: Document['type']) => {
    const colors = {
      contract: 'bg-blue-100 text-blue-800',
      invoice: 'bg-green-100 text-green-800',
      legal: 'bg-purple-100 text-purple-800',
      certificate: 'bg-orange-100 text-orange-800',
      other: 'bg-gray-100 text-gray-800'
    };
    return colors[type] || colors.other;
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setFilter({ ...filter, search: query });
  };

  const handleBulkAction = async (action: string) => {
    if (selectedDocuments.length === 0) return;

    switch (action) {
      case 'delete':
        if (confirm(`¿Estás seguro de eliminar ${selectedDocuments.length} documentos?`)) {
          // Eliminar cada documento seleccionado
          for (const id of selectedDocuments) {
            await deleteDocument(id);
          }
          clearSelection();
        }
        break;
      case 'archive':
        await bulkUpdateStatus(selectedDocuments, 'archived');
        clearSelection();
        break;
      case 'approve':
        await bulkUpdateStatus(selectedDocuments, 'approved');
        clearSelection();
        break;
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header con estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-500" />
              <div>
                <p className="text-sm text-gray-600">Total Documentos</p>
                <p className="text-2xl font-bold">{stats.total}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-yellow-500" />
              <div>
                <p className="text-sm text-gray-600">Pendientes</p>
                <p className="text-2xl font-bold">{stats.pendingReview}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Plus className="w-5 h-5 text-green-500" />
              <div>
                <p className="text-sm text-gray-600">Nuevos (7 días)</p>
                <p className="text-2xl font-bold">{stats.recentlyCreated}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <div>
                <p className="text-sm text-gray-600">Aprobados</p>
                <p className="text-2xl font-bold">{stats.byStatus.approved || 0}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Barra de herramientas */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-2 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Buscar documentos..."
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Button variant="outline" onClick={openFilter}>
                <Filter className="w-4 h-4 mr-2" />
                Filtros
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 border rounded-md">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>

              <Select
                value={`${sort.field}-${sort.direction}`}
                onValueChange={(value) => {
                  const [field, direction] = value.split('-');
                  setSort({ field: field as any, direction: direction as 'asc' | 'desc' });
                }}
              >
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="updatedAt-desc">Más recientes</SelectItem>
                  <SelectItem value="updatedAt-asc">Más antiguos</SelectItem>
                  <SelectItem value="title-asc">Título A-Z</SelectItem>
                  <SelectItem value="title-desc">Título Z-A</SelectItem>
                  <SelectItem value="type-asc">Tipo A-Z</SelectItem>
                  <SelectItem value="status-asc">Estado A-Z</SelectItem>
                </SelectContent>
              </Select>

              <Button onClick={openCreate}>
                <Plus className="w-4 h-4 mr-2" />
                Nuevo Documento
              </Button>
            </div>
          </div>

          {/* Acciones masivas */}
          <AnimatePresence>
            {selectedDocuments.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-blue-900">
                    {selectedDocuments.length} documento(s) seleccionado(s)
                  </span>
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleBulkAction('approve')}
                    >
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Aprobar
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleBulkAction('archive')}
                    >
                      <Archive className="w-4 h-4 mr-1" />
                      Archivar
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleBulkAction('delete')}
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      Eliminar
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={clearSelection}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>

      {/* Vista de documentos */}
      <div className={
        viewMode === 'grid' 
          ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'
          : 'space-y-2'
      }>
        <AnimatePresence>
          {documents.map((document, index) => (
            <motion.div
              key={document.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: index * 0.05 }}
            >
              {viewMode === 'grid' ? (
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between">
                      <Checkbox
                        checked={selectedDocuments.includes(document.id)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            selectDocument(document.id);
                          } else {
                            deselectDocument(document.id);
                          }
                        }}
                      />
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="w-4 h-4 mr-2" />
                            Ver
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="w-4 h-4 mr-2" />
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Download className="w-4 h-4 mr-2" />
                            Descargar
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Share className="w-4 h-4 mr-2" />
                            Compartir
                          </DropdownMenuItem>
                          <Separator />
                          <DropdownMenuItem
                            className="text-red-600"
                            onClick={() => deleteDocument(document.id)}
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Eliminar
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <FileText className="w-5 h-5 text-blue-500" />
                        <h3 className="font-medium text-sm line-clamp-2">{document.title}</h3>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {getStatusIcon(document.status)}
                        <Badge variant="secondary" className={getTypeColor(document.type)}>
                          {document.type}
                        </Badge>
                      </div>
                      
                      {document.description && (
                        <p className="text-xs text-gray-600 line-clamp-2">
                          {document.description}
                        </p>
                      )}
                      
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {document.updatedAt.toLocaleDateString()}
                        </div>
                        {document.fileSize && (
                          <div className="flex items-center gap-1">
                            <FileText className="w-3 h-3" />
                            {formatFileSize(document.fileSize)}
                          </div>
                        )}
                      </div>
                      
                      {document.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {document.tags.slice(0, 3).map(tag => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                          {document.tags.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{document.tags.length - 3}
                            </Badge>
                          )}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="hover:shadow-sm transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <Checkbox
                        checked={selectedDocuments.includes(document.id)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            selectDocument(document.id);
                          } else {
                            deselectDocument(document.id);
                          }
                        }}
                      />
                      
                      <div className="flex items-center gap-2">
                        <FileText className="w-5 h-5 text-blue-500" />
                        {getStatusIcon(document.status)}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium truncate">{document.title}</h3>
                        <p className="text-sm text-gray-600 truncate">
                          {document.description || 'Sin descripción'}
                        </p>
                      </div>
                      
                      <div className="flex items-center gap-4">
                        <Badge className={getTypeColor(document.type)}>
                          {document.type}
                        </Badge>
                        
                        <div className="text-sm text-gray-500 min-w-0">
                          {document.updatedAt.toLocaleDateString()}
                        </div>
                        
                        {document.fileSize && (
                          <div className="text-sm text-gray-500">
                            {formatFileSize(document.fileSize)}
                          </div>
                        )}
                        
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Eye className="w-4 h-4 mr-2" />
                              Ver
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit className="w-4 h-4 mr-2" />
                              Editar
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Download className="w-4 h-4 mr-2" />
                              Descargar
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Share className="w-4 h-4 mr-2" />
                              Compartir
                            </DropdownMenuItem>
                            <Separator />
                            <DropdownMenuItem
                              className="text-red-600"
                              onClick={() => deleteDocument(document.id)}
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Eliminar
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Estado vacío */}
      {documents.length === 0 && !isLoading && (
        <Card>
          <CardContent className="p-12 text-center">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No hay documentos
            </h3>
            <p className="text-gray-600 mb-4">
              Comienza creando tu primer documento o subiendo archivos existentes.
            </p>
            <Button onClick={openCreate}>
              <Plus className="w-4 h-4 mr-2" />
              Crear Documento
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Estado de carga */}
      {isLoading && (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      )}
    </div>
  );
};

export default DocumentManager;
