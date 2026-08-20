
import { useState, useCallback, useMemo } from 'react';
import { Document, DocumentFilter, DocumentSort } from '@/types/documentManager';

export const useDocumentFilters = (documents: Document[]) => {
  const [filter, setFilter] = useState<DocumentFilter>({});
  const [sort, setSort] = useState<DocumentSort>({ field: 'updatedAt', direction: 'desc' });

  const filteredAndSortedDocuments = useMemo(() => {
    let filtered = documents;

    // Aplicar filtros
    if (filter.type?.length) {
      filtered = filtered.filter(doc => filter.type!.includes(doc.type));
    }
    
    if (filter.status?.length) {
      filtered = filtered.filter(doc => filter.status!.includes(doc.status));
    }
    
    if (filter.tags?.length) {
      filtered = filtered.filter(doc => 
        filter.tags!.some(tag => doc.tags.includes(tag))
      );
    }
    
    if (filter.search) {
      const searchLower = filter.search.toLowerCase();
      filtered = filtered.filter(doc => 
        doc.title.toLowerCase().includes(searchLower) ||
        doc.description?.toLowerCase().includes(searchLower) ||
        doc.tags.some(tag => tag.toLowerCase().includes(searchLower))
      );
    }
    
    if (filter.dateRange) {
      filtered = filtered.filter(doc => 
        doc.createdAt >= filter.dateRange!.start &&
        doc.createdAt <= filter.dateRange!.end
      );
    }

    // Aplicar ordenación
    filtered.sort((a, b) => {
      const aValue = a[sort.field];
      const bValue = b[sort.field];
      
      if (aValue < bValue) return sort.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sort.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [documents, filter, sort]);

  return {
    filter,
    sort,
    setFilter,
    setSort,
    filteredDocuments: filteredAndSortedDocuments
  };
};
