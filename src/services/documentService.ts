
import { Document } from '@/types/documentManager';

export const documentService = {
  async createDocument(docData: Partial<Document>): Promise<Document> {
    // Simular creación de documento
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newDoc: Document = {
      id: Date.now().toString(),
      title: docData.title || 'Documento sin título',
      type: docData.type || 'other',
      category: docData.category || 'General',
      status: 'draft',
      tags: docData.tags || [],
      description: docData.description,
      version: 1,
      createdAt: new Date(),
      updatedAt: new Date(),
      createdBy: 'current-user',
      permissions: [
        {
          userId: 'current-user',
          permission: 'admin',
          grantedAt: new Date(),
          grantedBy: 'system'
        }
      ],
      metadata: docData.metadata || {},
      ...docData
    };

    return newDoc;
  },

  async updateDocument(id: string, updates: Partial<Document>): Promise<string> {
    await new Promise(resolve => setTimeout(resolve, 800));
    return id;
  },

  async deleteDocument(id: string): Promise<string> {
    await new Promise(resolve => setTimeout(resolve, 500));
    return id;
  },

  async bulkUpdateStatus(documentIds: string[], status: Document['status']): Promise<string[]> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return documentIds;
  },

  getMockDocuments(): Document[] {
    return [
      {
        id: '1',
        title: 'Contrato de Servicios Profesionales',
        type: 'contract',
        category: 'Servicios',
        status: 'approved',
        tags: ['contrato', 'servicios', 'profesional'],
        description: 'Contrato para servicios de consultoría legal',
        fileName: 'contrato-servicios.pdf',
        fileSize: 245760,
        mimeType: 'application/pdf',
        version: 2,
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        createdBy: 'user-1',
        permissions: [
          {
            userId: 'user-1',
            permission: 'admin',
            grantedAt: new Date(),
            grantedBy: 'system'
          }
        ],
        metadata: {
          clientName: 'Empresa ABC SL',
          contractValue: 5000,
          currency: 'EUR'
        },
        workflow: [
          {
            id: 'draft',
            name: 'Borrador',
            status: 'completed',
            completedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
          },
          {
            id: 'review',
            name: 'Revisión Legal',
            status: 'completed',
            assignedTo: 'lawyer-1',
            completedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
          },
          {
            id: 'approval',
            name: 'Aprobación',
            status: 'completed',
            completedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
          }
        ]
      },
      {
        id: '2',
        title: 'Factura Servicios Enero 2024',
        type: 'invoice',
        category: 'Facturación',
        status: 'review',
        tags: ['factura', 'enero', '2024'],
        description: 'Factura de servicios prestados en enero',
        fileName: 'factura-enero-2024.pdf',
        fileSize: 128000,
        mimeType: 'application/pdf',
        version: 1,
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        createdBy: 'user-1',
        permissions: [
          {
            userId: 'user-1',
            permission: 'admin',
            grantedAt: new Date(),
            grantedBy: 'system'
          }
        ],
        metadata: {
          invoiceNumber: 'INV-2024-001',
          amount: 1200,
          currency: 'EUR',
          dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
        }
      }
    ];
  }
};
