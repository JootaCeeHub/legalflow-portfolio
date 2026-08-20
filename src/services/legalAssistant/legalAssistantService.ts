
import { QueryManager } from './queryManager';
import { TemplateService } from './templateService';
import { DocumentManager } from './documentManager';
import { LegalQuery, LegalResponse, LegalTemplate, LegalAdvice } from './types';

class LegalAssistantService {
  private static instance: LegalAssistantService;
  private queryManager: QueryManager;
  private templateService: TemplateService;
  private documentManager: DocumentManager;

  private constructor() {
    this.queryManager = new QueryManager();
    this.templateService = new TemplateService();
    this.documentManager = new DocumentManager();
  }

  static getInstance(): LegalAssistantService {
    if (!LegalAssistantService.instance) {
      LegalAssistantService.instance = new LegalAssistantService();
    }
    return LegalAssistantService.instance;
  }

  async processLegalQuery(query: LegalQuery): Promise<{ success: boolean; response?: LegalResponse; error?: string }> {
    return this.queryManager.processLegalQuery(query);
  }

  async generateLegalDocument(templateId: string, variables: Record<string, any>): Promise<{ success: boolean; documentContent?: string; error?: string }> {
    return this.templateService.generateLegalDocument(templateId, variables);
  }

  async getLegalTemplates(category?: string): Promise<LegalTemplate[]> {
    return this.templateService.getLegalTemplates(category);
  }

  async analyzeLegalDocument(documentContent: string): Promise<{ success: boolean; analysis?: LegalAdvice; error?: string }> {
    return this.documentManager.analyzeLegalDocument(documentContent);
  }

  async getQueryHistory(limit: number = 10): Promise<{ queries: LegalQuery[]; responses: LegalResponse[] }> {
    return this.queryManager.getQueryHistory(limit);
  }
}

export const legalAssistantService = LegalAssistantService.getInstance();
export * from './types';
