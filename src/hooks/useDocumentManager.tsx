
import { useDocumentState } from '@/hooks/useDocumentState';
import { useDocumentFilters } from '@/hooks/useDocumentFilters';
import { useDocumentActions } from '@/hooks/useDocumentActions';
import { calculateDocumentStats } from '@/utils/documentStats';

export const useDocumentManager = () => {
  const {
    documents: allDocuments,
    selectedDocuments,
    setSelectedDocuments,
    addDocument,
    updateDocument,
    removeDocument,
    bulkUpdateDocumentStatus,
    selectDocument,
    deselectDocument,
    selectAllDocuments,
    clearSelection
  } = useDocumentState();

  const {
    filter,
    sort,
    setFilter,
    setSort,
    filteredDocuments
  } = useDocumentFilters(allDocuments);

  const {
    createDocument,
    updateDocument: updateDocumentAction,
    deleteDocument,
    bulkUpdateStatus,
    isLoading,
    operationError
  } = useDocumentActions(
    addDocument,
    updateDocument,
    removeDocument,
    bulkUpdateDocumentStatus,
    allDocuments
  );

  const getDocumentStats = () => calculateDocumentStats(allDocuments);

  return {
    // Estado
    documents: filteredDocuments,
    allDocuments,
    filter,
    sort,
    selectedDocuments,
    isLoading,
    operationError,
    
    // Acciones
    createDocument,
    updateDocument: updateDocumentAction,
    deleteDocument,
    bulkUpdateStatus,
    
    // Filtros y ordenación
    setFilter,
    setSort,
    setSelectedDocuments,
    
    // Utilidades
    getDocumentStats,
    
    // Selección
    selectDocument,
    deselectDocument,
    selectAllDocuments,
    clearSelection
  };
};

// Re-export types for backwards compatibility
export type { Document, DocumentFilter, DocumentSort, DocumentPermission, WorkflowStep } from '@/types/documentManager';
