
import { useCallback } from 'react';
import { useAppContext } from '@/contexts/AppContext';
import { useAsyncOperation } from '@/hooks/useAsyncOperation';
import { Document } from '@/types/documentManager';
import { documentService } from '@/services/documentService';

export const useDocumentActions = (
  addDocument: (doc: Document) => void,
  updateDocument: (id: string, updates: Partial<Document>) => void,
  removeDocument: (id: string) => void,
  bulkUpdateDocumentStatus: (ids: string[], status: Document['status']) => void,
  documents: Document[]
) => {
  const { addActivity } = useAppContext();
  const {
    execute: executeDocumentAction,
    loading: isLoading,
    error: operationError
  } = useAsyncOperation<any>();

  const createDocument = useCallback(async (docData: Partial<Document>) => {
    return executeDocumentAction(
      async () => {
        const newDoc = await documentService.createDocument(docData);
        addDocument(newDoc);
        
        addActivity({
          type: 'document',
          title: 'Documento creado',
          description: `Se ha creado el documento "${newDoc.title}"`,
          status: 'completed',
          metadata: { documentId: newDoc.id, action: 'create' }
        });

        return newDoc;
      },
      {
        successMessage: 'Documento creado exitosamente',
        errorMessage: 'Error al crear el documento',
        context: { operation: 'DocumentManager.createDocument', documentTitle: docData.title }
      }
    );
  }, [executeDocumentAction, addActivity, addDocument]);

  const updateDocumentAction = useCallback(async (id: string, updates: Partial<Document>) => {
    return executeDocumentAction(
      async () => {
        await documentService.updateDocument(id, updates);
        updateDocument(id, updates);

        addActivity({
          type: 'document',
          title: 'Documento actualizado',
          description: `Se ha actualizado el documento con ID: ${id}`,
          status: 'completed',
          metadata: { documentId: id, action: 'update' }
        });

        return id;
      },
      {
        successMessage: 'Documento actualizado exitosamente',
        errorMessage: 'Error al actualizar el documento',
        context: { operation: 'DocumentManager.updateDocument', documentId: id }
      }
    );
  }, [executeDocumentAction, addActivity, updateDocument]);

  const deleteDocument = useCallback(async (id: string) => {
    return executeDocumentAction(
      async () => {
        await documentService.deleteDocument(id);
        
        const doc = documents.find(d => d.id === id);
        removeDocument(id);

        addActivity({
          type: 'document',
          title: 'Documento eliminado',
          description: `Se ha eliminado el documento "${doc?.title || id}"`,
          status: 'completed',
          metadata: { documentId: id, action: 'delete' }
        });

        return id;
      },
      {
        successMessage: 'Documento eliminado exitosamente',
        errorMessage: 'Error al eliminar el documento',
        context: { operation: 'DocumentManager.deleteDocument', documentId: id }
      }
    );
  }, [executeDocumentAction, addActivity, documents, removeDocument]);

  const bulkUpdateStatus = useCallback(async (documentIds: string[], status: Document['status']) => {
    return executeDocumentAction(
      async () => {
        await documentService.bulkUpdateStatus(documentIds, status);
        bulkUpdateDocumentStatus(documentIds, status);

        addActivity({
          type: 'document',
          title: 'Actualización masiva',
          description: `Se ha actualizado el estado de ${documentIds.length} documentos a "${status}"`,
          status: 'completed',
          metadata: { documentIds, newStatus: status, action: 'bulkUpdate' }
        });

        return documentIds;
      },
      {
        successMessage: `${documentIds.length} documentos actualizados exitosamente`,
        errorMessage: 'Error en la actualización masiva',
        context: { operation: 'DocumentManager.bulkUpdateStatus', documentCount: documentIds.length }
      }
    );
  }, [executeDocumentAction, addActivity, bulkUpdateDocumentStatus]);

  return {
    createDocument,
    updateDocument: updateDocumentAction,
    deleteDocument,
    bulkUpdateStatus,
    isLoading,
    operationError
  };
};
