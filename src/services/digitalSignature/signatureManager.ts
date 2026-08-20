
import { SignatureOperations } from './signatureOperations';
import { SignatureData, SignatureVerification } from './types';

export class SignatureManager {
  private signatureOps: SignatureOperations;

  constructor() {
    this.signatureOps = new SignatureOperations();
  }

  async createSignature(signatureData: SignatureData): Promise<{ success: boolean; signatureId?: string; error?: string }> {
    return this.signatureOps.createSignature(signatureData);
  }

  async verifySignature(signatureId: string): Promise<SignatureVerification | null> {
    return this.signatureOps.verifySignature(signatureId);
  }

  async generateSignatureCertificate(userId: string): Promise<{ success: boolean; certificateId?: string; error?: string }> {
    return this.signatureOps.generateSignatureCertificate(userId);
  }
}
