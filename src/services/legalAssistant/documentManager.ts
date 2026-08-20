
import { DocumentAnalyzer } from './documentAnalyzer';
import { LegalAdvice } from './types';

export class DocumentManager {
  private documentAnalyzer: DocumentAnalyzer;

  constructor() {
    this.documentAnalyzer = new DocumentAnalyzer();
  }

  async analyzeLegalDocument(documentContent: string): Promise<{ success: boolean; analysis?: LegalAdvice; error?: string }> {
    return this.documentAnalyzer.analyzeLegalDocument(documentContent);
  }
}
