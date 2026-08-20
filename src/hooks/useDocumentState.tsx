
import { useState, useCallback, useEffect } from 'react';
import { Document } from '@/types/documentManager';
import { documentService } from '@/services/documentService';

export const useDocumentState = () => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [selectedDocuments, setSelectedDocuments] = useState<string[]>([]);

  // Inicializar con datos mock
  useEffect(() => {
    const mockDocuments = documentService.getMockDocuments();
    setDocuments(mockDocuments);
  }, []);

  const addDocument = useCallback((document: Document) => {
    setDocuments(prev => [document, ...prev]);
  }, []);

  const updateDocument = useCallback((id: string, updates: Partial<Document>) => {
    setDocuments(prev => prev.map(doc => 
      doc.id === id 
        ? { 
            ...doc, 
            ...updates, 
            updatedAt: new Date(),
            version: doc.version + 1
          }
        : doc
    ));
  }, []);

  const removeDocument = useCallback((id: string) => {
    setDocuments(prev => prev.filter(d => d.id !== id));
  }, []);

  const bulkUpdateDocumentStatus = useCallback((documentIds: string[], status: Document['status']) => {
    setDocuments(prev => prev.map(doc => 
      documentIds.includes(doc.id) 
        ? { ...doc, status, updatedAt: new Date() }
        : doc
    ));
  }, []);

  // Funciones de selección
  const selectDocument = useCallback((id: string) => {
    setSelectedDocuments(prev => [...prev, id]);
  }, []);

  const deselectDocument = useCallback((id: string) => {
    setSelectedDocuments(prev => prev.filter(docId => docId !== id));
  }, []);

  const selectAllDocuments = useCallback(() => {
    setSelectedDocuments(documents.map(doc => doc.id));
  }, [documents]);

  const clearSelection = useCallback(() => {
    setSelectedDocuments([]);
  }, []);

  return {
    documents,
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
  };
};
