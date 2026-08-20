
import { Document, DocumentStats } from '@/types/documentManager';

export const calculateDocumentStats = (documents: Document[]): DocumentStats => {
  const stats: DocumentStats = {
    total: documents.length,
    byType: {},
    byStatus: {},
    recentlyCreated: documents.filter(doc => 
      doc.createdAt > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    ).length,
    pendingReview: documents.filter(doc => doc.status === 'review').length
  };

  documents.forEach(doc => {
    stats.byType[doc.type] = (stats.byType[doc.type] || 0) + 1;
    stats.byStatus[doc.status] = (stats.byStatus[doc.status] || 0) + 1;
  });

  return stats;
};
