
import { DocumentOperations } from './documentOperations';
import { DigitalSignature } from './types';

export class DocumentManager {
  private documentOps: DocumentOperations;

  constructor() {
    this.documentOps = new DocumentOperations();
  }

  async getDocumentSignatures(documentId: string): Promise<DigitalSignature[]> {
    return this.documentOps.getDocumentSignatures(documentId);
  }

  async uploadDocument(file: File): Promise<{ success: boolean; documentId?: string; fileUrl?: string; error?: string }> {
    return this.documentOps.uploadDocument(file);
  }
}
