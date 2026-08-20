
import { SignatureManager } from './signatureManager';
import { DocumentManager } from './documentManager';
import { SignatureData, DigitalSignature, SignatureVerification } from './types';

class DigitalSignatureService {
  private static instance: DigitalSignatureService;
  private signatureManager: SignatureManager;
  private documentManager: DocumentManager;

  private constructor() {
    this.signatureManager = new SignatureManager();
    this.documentManager = new DocumentManager();
  }

  static getInstance(): DigitalSignatureService {
    if (!DigitalSignatureService.instance) {
      DigitalSignatureService.instance = new DigitalSignatureService();
    }
    return DigitalSignatureService.instance;
  }

  async createSignature(signatureData: SignatureData): Promise<{ success: boolean; signatureId?: string; error?: string }> {
    return this.signatureManager.createSignature(signatureData);
  }

  async verifySignature(signatureId: string): Promise<SignatureVerification | null> {
    return this.signatureManager.verifySignature(signatureId);
  }

  async getDocumentSignatures(documentId: string): Promise<DigitalSignature[]> {
    return this.documentManager.getDocumentSignatures(documentId);
  }

  async generateSignatureCertificate(userId: string): Promise<{ success: boolean; certificateId?: string; error?: string }> {
    return this.signatureManager.generateSignatureCertificate(userId);
  }

  async uploadDocument(file: File): Promise<{ success: boolean; documentId?: string; fileUrl?: string; error?: string }> {
    return this.documentManager.uploadDocument(file);
  }
}

export const digitalSignatureService = DigitalSignatureService.getInstance();
export * from './types';
